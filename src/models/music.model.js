const mongoose = require('mongoose')

const musicSchema = new mongoose.Schema({
    uri: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    }, 

    artist:{
        type: mongoose.Schema.Types.ObjectId, //artist user collection me jakar hi store hoga 
        ref: "user", //user model me collection ka naam user hai 
        required: true
    }
})

const musicModel = mongoose.model("music" , musicSchema) // music is collection name 

module.exports = musicModel