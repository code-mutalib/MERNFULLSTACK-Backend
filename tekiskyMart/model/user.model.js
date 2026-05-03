import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  mobile: {
    type: Number,
    required: true,
  },
  password: {
      type: String,
      required: true,
    },

});

const userModel = mongoose.model("User", userSchema);

export default userModel;
