import mongoose from "mongoose";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const usersSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, match: emailRegex},
    password: { type: String, required: true, trim: true },
    cartData: { type: Object, default: {} }
  },
  { minimize: false }
);

const usersModel =  mongoose.model("users", usersSchema);

export default usersModel;
