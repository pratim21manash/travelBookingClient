import { Schema, model } from 'mongoose'

const hotelBookingSchema = new Schema({
    guestName: { type: String, required: true },
    email: { type: String, required: true },
    hotel: { type: String, required: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    guests: { type: Number, required: true },
    rooms: { type: Number, default: 1 },
    totalPrice: { type: Number },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
        default: 'Pending'
    }
}, { timestamps: true })

const hotelPropertySchema = new Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    city: { type: String },
    country: { type: String },
    rating: { type: Number, min: 1, max: 5 },
    basePrice: { type: Number, required: true },
    amenities: [String],
    images: [String],
    description: String,
    isActive: { type: Boolean, default: true }
}, { timestamps: true })

export const HotelBooking = model('HotelBooking', hotelBookingSchema)
export const HotelProperty = model('HotelProperty', hotelPropertySchema)