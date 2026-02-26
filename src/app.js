const express = require('express')
const connectDB = require('./db/db.js')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/auth.routes.js')
const musicRoutes = require('./routes/music.routes.js')

const app = express()

connectDB()
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth' , authRoutes)
app.use('/api/music' , musicRoutes)





module.exports = app