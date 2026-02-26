const userModel = require('../models/user.model.js')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerUser(req,res) {
    const {username , email , password , role = "user"}  = req.body

    const isUserAlreadyExist = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExist){
        return res.status(409).json({
            message: "User already Exist"
        })
    }

    const hash = await bcrypt.hash(password , 10)

    const user = await userModel.create({
        username , email , password: hash , role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role
    } , process.env.JWT_TOKEN)


    res.cookie("token" , token)


    res.status(201).json({
        message: "User Created Successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            password: user.password,
            role: user.role
        }
    })


}

async function loginUser(req,res){
    const {username , email , password} = req.body

    const user = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(401).json({
            message: "Invalid user credentails"
        })
    }

    const isPasswordValid = await bcrypt.compare(password , user.password) //password ko convert in hash and then compare from password from our DB

    if(!isPasswordValid){
        return res.status(401).json({
            message: "Invalid credentails"
        })
    }

    //if pass. valid
    const token = jwt.sign({
        id: user._id,
        role: user.role
    } , process.env.JWT_TOKEN)

    res.cookie("token" , token)

    res.status(200).json({
        message: "User logged in successfully",
        user
    })

}

async function logoutUser(req,res){
    res.clearCookie("token")

    res.status(200).json({
        message: "Logout successfully"
    })
}

module.exports = { registerUser , loginUser , logoutUser}