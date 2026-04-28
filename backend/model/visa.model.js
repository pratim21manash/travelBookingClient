import { Schema, model } from 'mongoose'

const visaInquirySchema = new Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    customerCity: { type: String },
    visaType: { type: String, enum: ['Tourist Visa', 'Business Visa', 'Student Visa', 'Work Visa'], default: 'Tourist Visa' },
    visaCountry: { type: String, required: true },
    message: { type: String },
    status: {
        type: String,
        enum: ['New', 'In Progress', 'Resolved', 'Rejected'],
        default: 'New'
    }
}, { timestamps: true })

const visaCountrySchema = new Schema({
    country: { type: String, required: true, unique: true },
    code: { type: String },
    processingFee: { type: Number, required: true },
    processingDays: { type: Number },
    requiredDocs: [String],
    isActive: { type: Boolean, default: true }
}, { timestamps: true })

export const VisaInquiry = model('VisaInquiry', visaInquirySchema)
export const VisaCountry = model('VisaCountry', visaCountrySchema)