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

    const emailVerificationToken = jwt.sign({
      email: user.email
    }, process.env.JWT_SECRET);

    await sendEmail({
      to: email,
      subject: "Welcome to Our App!",
      html: `<h1>Welcome, ${username}!</h1>
            <p>Thank you for registering.</p>
            <p>Please verify your email by clicking the link below:</p>
            <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}">Verify Email</a>
            <p>Thank you for joining us! we look forword to serve you</p>`,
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

export async function verifyEmail(req, res){

  const {token} = req.query;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findOne({ email: decoded.email })

    if(!user){
      return res.status(400).json({
        message: "Invalid token",
        success: false,
        err: "user not found"
      })
    }

    user.verified = true;

    await user.save()

    const html = `<h1>Email verified successfully</h1>
                <p>Thank you for verifying your email. You can now log in to your account.</p>
                <a href="http://localhost:3000/login">Login</a>`

   return res.send(html)

  } catch (error) {
    return res.status(400).json({
      message: "Invalid token",
      success: false,
      err: error.message
    });
  }

}

export async function login(req, res) {
  try {
    const { identifier, email, username, password } = req.body;
    const loginIdentifier = String(identifier || email || username || "").trim().toLowerCase();

    if (!loginIdentifier) {
      return res.status(400).json({
        message: "Invalid credentials",
        success: false,
        err: "Username or email is required"
      });
    }

    const user = await userModel.findOne({
      $or: [{ email: loginIdentifier }, { username: loginIdentifier }]
    }).select("+password");

    if(!user){
      return res.status(400).json({
        message: "Invalid credentials",
        success: false,
        err: "user not found"
      })
    }

    const comparePassword = await user.comparePassword(password);

    if(!comparePassword){
      return res.status(400).json({
        message: "Invalid credentials",
        success: false,
        err: "password is incorrect"
      })
    }

    if(!user.verified){
      return res.status(400).json({
        message: "Email not verified",
        success: false,
        err: "Please verify your email before logging in"
      })
    }

    const token = jwt.sign({
      id: user._id,
    }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.cookie("token", token)

    res.status(200).json({
      message: "Login successful",
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: "Login failed",
      success: false,
      err: error.message
    });
  }
}

export async function getMe(req, res) {

  const userId = req.user.id;

  const user = await userModel.findById(userId)

  if(!user){
    return res.status(404).json({
      message: "User not found",
      success: false,
      err: "user not found"
    })
  }

  res.status(200).json({
    message: "User found",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
}