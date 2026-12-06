import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../services/mail.service.js";

export async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists (username or email)
    const existingUser = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Username or email already exists",
      });
    }

    // Create user (password is hashed automatically by the pre-save hook)
    const user = await userModel.create({ username, email, password });

    await sendEmail({
      to: email,
      subject: "Welcome to Our App!",
      html: `<h1>Welcome, ${username}!</h1><p>Thank you for registering.</p>`,
      text: `Welcome, ${username}! Thank you for registering.`,
    });


    // Return success response (password is excluded by toJSON transform)
    res.status(201).json({
      message: "User registered successfully",
      user
    });
  } catch (error) { 
    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
}