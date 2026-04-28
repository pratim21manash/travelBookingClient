import { Schema, model } from 'mongoose'

const pressReleaseSchema = new Schema({
    title: { type: String, required: true },
    date: { type: Date, required: true },
    tag: { type: String },
    excerpt: { type: String, required: true },
    content: { type: String },
    isActive: { type: Boolean, default: true }
}, { timestamps: true })

const mediaCoverageSchema = new Schema({
    outlet: { type: String, required: true },
    headline: { type: String, required: true },
    date: { type: String },
    logo: { type: String },
    link: { type: String }
}, { timestamps: true })

export const PressRelease = model('PressRelease', pressReleaseSchema)
export const MediaCoverage = model('MediaCoverage', mediaCoverageSchema)