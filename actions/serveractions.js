"use server"
import Razorpay from "razorpay"
import payment from "@/models/payment"
import connectDB from "@/db/connectDB"  
import user from "@/models/user"

export const initiate = async (amount, to_user, payemntform) => {
  await connectDB()
  const creator = await user.findOne({
    username: to_user,
  });

  const instance = new Razorpay({
    key_id: creator.razorpayid,
    key_secret: creator.razorpaysecret,
  });

  let options = {
    amount: Number.parseInt(amount),
    currency: "INR",
  }

  let x = await instance.orders.create(options)
  console.log("Created order:", x.id)

  // create a payment object which shoes pending payment in the data base 

  const created = await payment.create({
    oid: x.id,
    amount: amount,
    to_user: to_user,
    name: payemntform.name,
    message: payemntform.message
  })

  console.log("CREATED PAYMENT =", created)
  return x
}


export const fetchuser = async (username) => {
  await connectDB();

  const u = await user.findOne({ username }).lean();

  if (!u) return null;

  return {
    ...u,
    _id: u._id.toString(),
  };
};
export const fetchpaymnet = async (username) => {
  await connectDB();

  const payments = await payment
    .find({ to_user: username })
    .sort({ amount: -1 })
    .lean();

  const plainPayments = payments.map((p) => ({
    ...p,
    _id: p._id.toString(),
  }));

  console.log("Plain payments =", plainPayments);

  return plainPayments;
}

export const updateProfile = async (data, oldUsername) => {
  await connectDB();

  const ndata = Object.fromEntries(data);

  // Check if username is being changed
  if (oldUsername !== ndata.username) {
    const existingUser = await user.findOne({
      username: ndata.username,
    });

    if (existingUser) {
      return {
        error: "Username already exists",
      };
    }
  }

  // Remove empty fields
  const updatedData = {};

  Object.keys(ndata).forEach((key) => {
   if (ndata[key]?.trim() !== "") {
      updatedData[key] = ndata[key];
    }
  });

  // Update only the provided fields
  await user.updateOne(
    { username: oldUsername },
    { $set: updatedData }
  );

  return {
    success: true,
  };
};