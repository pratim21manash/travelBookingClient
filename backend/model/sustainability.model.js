import { Schema, model } from 'mongoose'

const sustainabilityPledgeSchema = new Schema({
    email: { type: String, required: true },
    pledgeType: { type: String, enum: ['tree', 'offset1', 'offset5', 'community'], required: true },
    amount: { type: Number, required: true },
    status: {
        type: String,
        enum: ['Pending', 'Completed', 'Failed'],
        default: 'Completed'
    }
}, { timestamps: true })

const sustainabilityStatSchema = new Schema({
    label: { type: String, required: true },
    value: { type: String, required: true },
    order: { type: Number, default: 0 }
})

export const SustainabilityPledge = model('SustainabilityPledge', sustainabilityPledgeSchema)
export const SustainabilityStat = model('SustainabilityStat', sustainabilityStatSchema)