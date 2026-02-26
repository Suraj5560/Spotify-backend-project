const musicModel = require('../models/music.model.js')
const jwt = require('jsonwebtoken')
const {uploadFile} = require('../services/storage.services.js')
const albumModel = require('../models/album.model.js')

async function createMusic(req, res) { // only artist can create music 

    const {title} = req.body
    const file = req.file

    const result = await uploadFile(file.buffer.toString('base64'))

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist : req.user.id
    })

    res.status(201).json({
        message: "Music created successfully",
        music
    })


}

async function createAlbum(req,res) {

        const {title , musics} = req.body

        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics: musics
        })

        res.status(201).json({
            message: "Album created successfully",
            album
        })

  
}

async function getAllMusics(req,res){

    const musics = await musicModel
    .find()
    .limit(1) // ek fetch pe only 2 songs we can also use .skip() to skip some songs 
    .populate("artist", "username")

    res.status(200).json({
        message: "Music fetch succesfully",
        musics
    })

}

async function getAllAlbums(req,res) {
    const albums = await albumModel.find().select("title artist").populate("artist" , "username")

    res.status(200).json({
        message: "Album fetch successfully",
        albums
    })
}

async function getAllAlbumById(req,res){
    const albumId = req.params.albumId

    const album  = await albumModel.findById(albumId).populate("artist" , "username email").populate("musics")

    return res.status(200).json({
        message: "Album fetch successfully",
        album
    })
}

module.exports = {createMusic , createAlbum , getAllMusics , getAllAlbums , getAllAlbumById}