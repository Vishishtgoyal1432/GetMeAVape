import mongoose from "mongoose";

const { schema, model } = mongoose;
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
       
    },

    email: {
        type: String,
        required: true,
    },

    username: {
        type: String,
    },

    profilepicture: {
        type: String,
    },

    cover: {
        type: String,
    },

    razorpayid: {
        type: String,
        
    },

    razorpaysecret: {
        type: String,
        
    },
});
const User =
  mongoose.models.User ||
  mongoose.model("User", UserSchema);

export default User;