import { Schema, model } from 'mongoose'

const flightInquirySchema = new Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    fromCity: { type: String, required: true },
    toCity: { type: String, required: true },
    message: { type: String, default: '' },
    status: {
        type: String,
        enum: ['New', 'In Progress', 'Confirmed', 'Cancelled'],
        default: 'New'
    }
}, { timestamps: true })

const flightRouteSchema = new Schema({
    flightNo: { type: String, required: true, unique: true },
    route: { type: String, required: true },
    airline: { type: String, required: true },
    duration: { type: String, required: true },
    departureTime: { type: String },
    arrivalTime: { type: String },
    price: { type: Number },
    status: {
        type: String,
        enum: ['Active', 'Scheduled', 'Delayed', 'Cancelled'],
        default: 'Active'
    }
}, { timestamps: true })

export const FlightInquiry = model('FlightInquiry', flightInquirySchema)
export const FlightRoute = model('FlightRoute', flightRouteSchema)