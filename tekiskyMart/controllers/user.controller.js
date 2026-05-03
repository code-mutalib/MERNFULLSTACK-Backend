import { comparePassword, toHashPassword } from "../auth/encrypt.js";
import { createJWT } from "../middleware/jwt.js";
import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";

export const createUser = async (req, res) => {
  try {
    //Validating input
    const { username, email, mobile, password } = req.body;

    if (!username || !email || !mobile || !password) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    //Validating if user already existed
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already existed!" });
    }

    //Hashing Password
    const hashedPassword = await toHashPassword(password);

    const user = await userModel.create({
      username,
      email,
      mobile,
      password: hashedPassword,
    });
    return res.status(201).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error in creating User" });
  }
};

export const findUserByEmail = async (email) => {
  try {
    return await userModel.findOne({ email });
  } catch (error) {
    console.log("Error in finding user by Email!", error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email",
      });
    }
    const userPassword = user.password;
    const isMatch = await comparePassword(password, userPassword);
    const token = createJWT(email);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "Error in Login" });
    console.log(error);
  }
};

export const getProfile = async (req, res) => {
  const bearerHeader = req.headers.authorization;
  const token = bearerHeader.split(" ")[1];

  try {
    const { email } = req.params;
    // console.log(email);
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    if (decode.email === email) {
      const user = await findUserByEmail(email);
      res.status(200).send({ user });
    } else {
      res.status(403).send({ error: "Unauthorized access" });
    }
  } catch (error) {
    console.log(error);
    res.status(401).send({ error: "Invalid token" });
  }
};
