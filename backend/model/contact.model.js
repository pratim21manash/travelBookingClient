import { Schema, model } from 'mongoose'

const contactMessageSchema = new Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    subject: { type: String },
    message: { type: String, required: true },
    status: {
        type: String,
        enum: ['New', 'In Progress', 'Resolved', 'Closed'],
        default: 'New'
    }
}, { timestamps: true })

export const ContactMessage = model('ContactMessage', contactMessageSchema)