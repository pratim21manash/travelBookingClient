import { Job, JobApplication } from "../model/career.model.js"

export const getAllJobs = async () => {
    return await Job.find({ isActive: true })
}

export const createJob = async (jobData) => {
    const job = new Job(jobData)
    return await job.save()
}

export const updateJob = async (id, jobData) => {
    return await Job.findByIdAndUpdate(id, jobData, { new: true })
}

export const deleteJob = async (id) => {
    return await Job.findByIdAndDelete(id)
}

export const createJobApplication = async (applicationData) => {
    const application = new JobApplication(applicationData)
    return await application.save()
}

export const getAllJobApplications = async () => {
    return await JobApplication.find().sort({ createdAt: -1 })
}

export const updateJobApplicationStatus = async (id, status) => {
    return await JobApplication.findByIdAndUpdate(id, { status }, { new: true })
}