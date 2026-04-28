import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
mongoose.connect(process.env.DB)

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import path from 'path'
import { fileURLToPath } from 'url'

import AuthRouter from './router/auth.router.js'
import FlightsRouter from './router/flights.router.js'
import HotelsRouter from './router/hotels.router.js'
import VisaRouter from './router/visa.router.js'
import CruiseRouter from './router/cruise.router.js'
import PackagesRouter from './router/packages.router.js'
import ForexRouter from './router/forex.router.js'
import BlogRouter from './router/blog.router.js'
import ContactRouter from './router/contact.router.js'
import CareersRouter from './router/careers.router.js'
import PressRouter from './router/press.router.js'
import SustainabilityRouter from './router/sustainability.router.js'
import DashboardRouter from './router/dashboard.router.js'
import NewsletterRouter from './router/newsletter.router.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 8080

app.listen(PORT, () => console.log(`Server running on ${PORT}`))

// Middleware
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Routes
app.use("/api/auth", AuthRouter)
app.use("/api/flights", FlightsRouter)
app.use("/api/hotels", HotelsRouter)
app.use("/api/visa", VisaRouter)
app.use("/api/cruise", CruiseRouter)
app.use("/api/packages", PackagesRouter)
app.use("/api/forex", ForexRouter)
app.use("/api/blog", BlogRouter)
app.use("/api/contact", ContactRouter)
app.use("/api/careers", CareersRouter)
app.use("/api/press", PressRouter)
app.use("/api/sustainability", SustainabilityRouter)
app.use("/api/dashboard", DashboardRouter)
app.use("/api/newsletter", NewsletterRouter)

// Not Found
app.use((req, res) => {
    res.status(404).json({ message: "Endpoint not found" })
})