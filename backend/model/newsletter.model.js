import { Schema, model } from 'mongoose'

const newsletterSubscriberSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    subscribedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true })

export const NewsletterSubscriber = model('NewsletterSubscriber', newsletterSubscriberSchema)