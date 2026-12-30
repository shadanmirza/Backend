import express from "express"
import useGraph from "./services/graph.ai.service.js"

const app = express()
app.use(express.json())

/* health check api */

app.get("/health", (req, res) => {
    res.status(200).json({
        message: " all is well "
    })
})

app.post("/use-graph",async (req, res) => {
    const value = await useGraph("how to achive job in data analytics very soon")
    console.log(value)
})

export default app