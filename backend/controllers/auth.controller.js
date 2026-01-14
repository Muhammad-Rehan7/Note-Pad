import bcrypt from "bcrypt";
import User from "../models/user.model.js";

import { generateTokenAndSetCookie } from "../lib/utiles/generateTokenAndSetCookie.js";

export const signupController = async (req, res) => {
  try {
    const { userName, email, password, fullName } = req.body;
    if (
      !userName.trim() ||
      !email.trim() ||
      !password.trim() ||
      !fullName.trim()
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.trim().length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }
    const exsitUser = await User.findOne({ email });
    if (exsitUser) {
      return res.status(400).json({ message: "email already exists" });
    }
    const userNameExsit = await User.findOne({ userName });
    if (userNameExsit) {
      return res.status(400).json({ message: "userName already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      userName,
      email,
      password: hashedPassword,
      fullName,
    });
    const newUser = await user.save();
    generateTokenAndSetCookie(res, newUser._id);
    res
      .status(201)
      .json({ message: "User registered successfully", data: newUser });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const loginController = async (req, res) => {
  const { email, password } = req.body;
  if (!email.trim() || !password.trim()) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "Invalid email or password" });
  }
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return res.status(400).json({ message: "Invalid email or password" });
  }
  generateTokenAndSetCookie(res, user._id);
  res.status(200).json({ message: "Login successful", data: user });
};

export const logoutController = (req, res) => {
  res.clearCookie("token", "", { maxAge: 0 });
  res.status(200).json({ message: "Logout successful" });
};

export const checkAuthController = (req, res) => {
  try {
    res.status(200).json({ message: "Authenticated", data: req.user });
  } catch (error) {
    console.error("Check auth error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
