import { Router } from "express";
import { register, verifyEmail, login, getMe } from "../controllers/auth.controller.js";
import { registerValidator, loginValidator } from "../validator/auth.validator.js";
import { authUser } from "../middleware/auth.middleware.js";

const authRouter = Router();

/**
* @route POST /api/auth/rebister
* @desc Register a new user
* @access Public
* @body { username, email, password }
*/
authRouter.post("/register", registerValidator, register);

/** 
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 * @body { identifier, password } - identifier may be a username or email
 */
authRouter.post("/login", loginValidator, login);

/** 
* @route GET /api/auth/verify-email
* @desc Verify user's email address
* @access Public
* @query { token }
*/
authRouter.get("/verify-email", verifyEmail);

/** 
 * @route GET /api/auth/get-me
 * @desc Get the currently logged-in user's information
 * @access Private
 * @header { Authorization: Bearer <token> }
 */
authRouter.get("/get-me", authUser, getMe);

export default authRouter;