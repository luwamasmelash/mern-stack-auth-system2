import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './confing/db.js'
import authRoutes from './Routes/auth.js'
import userRoutes from './Routes/users.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'

dotenv.config()

const PORT = process.env.PORT || 5000
const app = express()

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(cookieParser())
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)


connectDB()
app.listen(PORT, () => {
    console.log(`Server started at port: ${PORT}`)
})
