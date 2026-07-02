import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import payment from "@/models/payment"
import Razorpay from "razorpay";
import connectDB from "@/db/connectDB"
import user from "@/models/user";

export const POST = async (req, res) => {
  await connectDB()
  let body = await req.formData()
  body = Object.fromEntries(body)
  console.log("BODY =", body)


  let p = await payment.findOne({ oid: body.razorpay_order_id })
  console.log("Payment found:", p)
  console.log("Searching for:", body.razorpay_order_id)
  if (!p) {
    return NextResponse.json({ success: false, massage: " order id not found " })
  }
  // Get the creator from the user collection
  const creator = await user.findOne({
    username: p.to_user,
  });

  if (!creator) {
    return NextResponse.json({
      success: false,
      message: "Creator not found",
    });
  }
  let xx = await validatePaymentVerification({
    "order_id": body.razorpay_order_id, "payment_id": body.razorpay_payment_id
  }, body.razorpay_signature
    , creator.razorpaysecret)

  if (xx) {
    const UpdatedPayment = await payment.findOneAndUpdate(
      { oid: body.razorpay_order_id },
      { status: true },
      { new: true }
    );

    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_URL}/${UpdatedPayment.to_user}?payment=true`
    );
  } else {
    return NextResponse.json({
      success: false,
      message: "payment verification failed"
    });
  }

}