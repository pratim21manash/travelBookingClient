import { Schema, model } from 'mongoose'

const packageBookingSchema = new Schema({
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    packageId: { type: String, required: true },
    packageName: { type: String },
    startDate: { type: Date },
    numberOfTravelers: { type: Number, default: 1 },
    specialRequests: { type: String },
    totalPrice: { type: Number },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'],
        default: 'Pending'
    }
}, { timestamps: true })

const curatedPackageSchema = new Schema({
    title: { type: String, required: true },
    pkgName: { type: String, required: true },
    route: { type: String }, // Primary location
    days: { type: String }, // e.g., "5 Days / 4 Nights"
    nights: { type: Number },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    image: { type: String },
    description: String,
    inclusions: [String],
    itinerary: [{
        day: Number,
        title: String,
        description: String
    }],
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false }
}, { timestamps: true })

export const PackageBooking = model('PackageBooking', packageBookingSchema)
export const CuratedPackage = model('CuratedPackage', curatedPackageSchema)