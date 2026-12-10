import "dotenv/config"
import app from "./src/app.js";
import connectDB from "./src/config/database.js";
import { getAi } from "./src/services/ai.service.js";

const PORT = process.env.PORT || 8000;

connectDB().catch((err)=>{
    console.error("MongoDB connection failed:", err);
    process.exit(1);
})

getAi()

app.listen(PORT, ()=>{
    console.log(`Server is connected to port ${PORT}`)
})