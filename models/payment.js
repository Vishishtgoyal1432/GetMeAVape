import mongoose from "mongoose";

const { schema, model } = mongoose;

const PaymentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
   oid: {
    type: String,
    required: true,
  },


  to_user: {
    type: String,
    required: true,
  },

 

  amount: {
    type: Number,
    required: true,
  },

  message: {
    type: String,
    default: "",
  },

  payment_id: {
    type: String,
  },

  status: {
    type: Boolean,
    default: false,
  },

 
});
const Payment =
  mongoose.models.Payment ||
  mongoose.model("Payment", PaymentSchema);

export default Payment;