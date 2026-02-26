const express = require('express')
const authController = require('../controller/auth.controller.js')

const router = express.Router() 

router.post('/register' , authController.registerUser)

router.post('/login' , authController.loginUser)
router.post('/logout' , authController.logoutUser) //token black listing is different topic it's means created token can't access my other user


module.exports = router  