import express from "express";
import cookieParser from "cookie-parser";


const app = express()

// Middleware
app.use(express.json())
app.use(cookieParser())

//Router
import authRouter from "./routes/auth.routes.js";

app.use("/api/auth", authRouter)

export default app