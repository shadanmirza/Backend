import app from "./src/app.js"
import dotenv from "dotenv"

dotenv.config()

app.listen(3000, ()=>{
    console.log("server is started on port 3000")
})