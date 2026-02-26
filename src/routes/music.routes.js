const express = require('express')
const musicController = require('../controller/music.controller.js')
const router = express.Router()
const multer = require('multer')
const authMiddleware = require('../middlewares/auth.middleware.js')

const upload = multer({
    storage: multer.memoryStorage()
})


router.post('/upload' , authMiddleware.authArtist , upload.single("music") /*   multer*/ ,musicController.createMusic)

router.post('/album' , authMiddleware.authArtist , musicController.createAlbum)

router.get('/' , authMiddleware.authUser , musicController.getAllMusics)
router.get('/albums' , authMiddleware.authUser , musicController.getAllAlbums)
router.get('/albums/:albumId' , authMiddleware.authUser , musicController.getAllAlbumById)


module.exports = router