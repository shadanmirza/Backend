const mongoose = require("mongoose")
const { type } = require("../config/cache")

const songSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },
    posterUrl: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    mood: {
        type: String,
        enum: {
            values: [ "sad", "happy", "surprised" ],
            message: "Enum is this"
        }
    }
})

const songModel = mongoose.model("songs", songSchema)

module.exports = songModel