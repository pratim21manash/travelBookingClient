import { Schema, model } from 'mongoose'

const forexOrderSchema = new Schema({
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String },
    currencyId: { type: String, required: true },
    currencyType: { type: String },
    foreignAmount: { type: Number, required: true },
    inrAmount: { type: Number, required: true },
    promoApplied: { type: Boolean, default: false },
    status: {
        type: String,
        enum: ['Pending', 'Processing', 'Completed', 'Cancelled'],
        default: 'Pending'
    }
}, { timestamps: true })

const forexCurrencySchema = new Schema({
    code: { type: String, required: true, unique: true },
    currencyId: { type: String, required: true, unique: true },
    label: { type: String },
    type: { type: String, enum: ['card', 'cash', 'both'], default: 'both' },
    flag: { type: String },
    rate: { type: Number, required: true },
    effectiveRate: { type: Number, required: true },
    isActive: { type: Boolean, default: true }
}, { timestamps: true })

export const ForexOrder = model('ForexOrder', forexOrderSchema)
export const ForexCurrency = model('ForexCurrency', forexCurrencySchema)