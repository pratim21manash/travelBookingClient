import { Schema, model } from 'mongoose'

const cruiseBookingSchema = new Schema({
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    cruiseId: { type: String, required: true },
    cruiseName: { type: String },
    cabinType: { type: String, enum: ['Interior', 'Ocean View', 'Balcony', 'Suite'] },
    numberOfTravelers: { type: Number, default: 2 },
    departureDate: { type: Date },
    totalCost: { type: Number },
    addons: {
        drinks: { type: Boolean, default: false },
        wifi: { type: Boolean, default: false },
        protection: { type: Boolean, default: true }
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
        default: 'Pending'
    }
}, { timestamps: true })

const cruiseListingSchema = new Schema({
    title: { type: String, required: true },
    cruiseLine: { type: String, required: true },
    nights: { type: Number, required: true },
    route: { type: String },
    pricePerPerson: { type: Number, required: true },
    departureDates: [Date],
    description: String,
    inclusions: [String],
    images: [String],
    isActive: { type: Boolean, default: true }
}, { timestamps: true })

export const CruiseBooking = model('CruiseBooking', cruiseBookingSchema)
export const CruiseListing = model('CruiseListing', cruiseListingSchema)