const songModel = require("../models/song.model")
const storageService = require("../services/storage.service")
const id3 = require("node-id3")

async function songUpload(req, res) {

    const songBuffer = req.file.buffer
    
    const {mood} = req.body
    const tags = id3.read(songBuffer)


    const [songFile, posterFile] = await Promise.all([
        storageService.uploadFile({
            buffer: songBuffer,
            filename: tags.title + ".mp3",
            folder: "/Backend/MoodWave/songs"
        }),
        storageService.uploadFile({
            buffer: tags.image.imageBuffer,
            filename: tags.title + ".jpeg",
            folder: "/Backend/MoodWave/posters"
        })
    ])

    const song = await songModel.create({
        title: tags.title,
        url: songFile.url,
        posterUrl: posterFile.url,
        mood
    })

    res.status(201).json({
        message: "song created successfully",
        song
    })
}

async function getSong(req, res) {
    
    const {mood} = req.query

    const song = await songModel.aggregate([
        { $match: { mood } },
        { $sample: { size: 1 } }
    ]);

    res.status(200).json({
        message: "song fatched successfully",
        song
    })
}

module.exports = {
    songUpload, getSong
}