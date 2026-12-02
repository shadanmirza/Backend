import { Router } from "express";
import { registerUser } from "../controllers/auth.controller.js";

const authRouter = Router()

authRouter.post("/register")


export default authRouter