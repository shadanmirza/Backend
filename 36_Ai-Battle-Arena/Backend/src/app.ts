import express from "express"
import useGraph from "./services/graph.ai.service.js"
import cors from "cors"
import morgan from "morgan"

const app = express()
app.use(express.json())
app.use(morgan("dev"));
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
}))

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

app.post("/invoke", async (req, res) => {
    const { problem } = req.body

    const result = await useGraph(problem)
    console.log(result)

    res.status(200).json({
        message: "Graph excuted successfully",
        success: true,
        data: result
    })
})

export default app