import express from "express"

const app = express()
app.use(express.json())

/* health check api */

app.get("/health", (req, res) => {
    res.status(200).json({
        message: " all is well "
    })
})

export default app