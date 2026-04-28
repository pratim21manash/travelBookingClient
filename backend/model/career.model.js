import { Schema, model } from 'mongoose'

const jobSchema = new Schema({
    title: { type: String, required: true },
    dept: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Remote'], default: 'Full-time' },
    description: { type: String },
    requirements: [String],
    isActive: { type: Boolean, default: true }
}, { timestamps: true })

const jobApplicationSchema = new Schema({
    jobId: { type: String, required: true },
    jobTitle: { type: String },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    resume: { type: String },
    coverLetter: { type: String },
    status: {
        type: String,
        enum: ['New', 'Reviewed', 'Shortlisted', 'Rejected', 'Hired'],
        default: 'New'
    }
}, { timestamps: true })

export const Job = model('Job', jobSchema)
export const JobApplication = model('JobApplication', jobApplicationSchema)