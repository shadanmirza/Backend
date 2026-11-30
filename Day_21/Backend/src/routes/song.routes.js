const express = require("express")
const upload = require("../middleware/upload.middleware")
const router = express.Router()
const songController = require("../controllers/song.controlller")

/**
 * POST /api/songs/
 */
router.post("/", upload.single("song"), songController.songUpload )

/**
 * GET /api/songs/
 */
router.get("/", songController.getSong)
module.exports = router