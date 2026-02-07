import { byte } from "webidl-conversions";
import usersModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
import validator from "validator";

//function to create token
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

//FOR USER LOGIN
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await usersModel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "Email does not exists",
      });
    }

    // Check password
    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Create token
    const token = createToken(user._id);

    res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Invalid email or password",
    });
  }
};
    
//FOR USER REGISTERATION
const registerUser = async (req, res) => {
  try {
    //get user info for register
    const { name, email, password } = req.body;

    //Check, if email already exists
    const exist = await usersModel.findOne({ email });

    if (exist) {
      return res.json({
        success: false,
        message: "User already exists",
      });
    }

    //Validating email and strong password
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Invalid email",
      });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Password must contain 8 characters",
      });
    }

    //hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashPass = await bcrypt.hash(password, salt);

    //adding data to mongo_db
    const newUser = new usersModel({
      name,
      email,
      password: hashPass,
    });

    const user = await newUser.save();

    const token = createToken(user._id);

    res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(404).json({ message: error.message, success: false });
  }
};

//FOR ADMIN LOGIN
const loginAdmin = async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (email === process.env.ADMIN_EMAIL && pass === process.env.ADMIN_PASS) {
      const token = jwt.sign(email + pass, process.env.JWT_SECRET);
      res.status(200).json({
        message: "Admin logged in",
        token,
      });
    }
  } catch (error) {
    res.status(404);
    console.log(error || "something went wrong");
  }
};

export { loginUser, registerUser, loginAdmin };
