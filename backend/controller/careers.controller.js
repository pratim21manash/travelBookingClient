import * as careersService from "../service/careers.service.js"
import { CatchError, TryError } from "../util/error.js"

export const getAllJobs = async (req, res) => {
    try {
        const jobs = await careersService.getAllJobs()
        res.json(jobs)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch jobs")
    }
}

export const createJob = async (req, res) => {
    try {
        const job = await careersService.createJob(req.body)
        res.status(201).json({ success: true, job })
    }
    catch (err) {
        CatchError(err, res, "Failed to create job")
    }
}

export const updateJob = async (req, res) => {
    try {
        const { id } = req.params
        const job = await careersService.updateJob(id, req.body)
        if (!job) throw TryError("Job not found", 404)
        res.json({ success: true, job })
    }
    catch (err) {
        CatchError(err, res, "Failed to update job")
    }
}

export const deleteJob = async (req, res) => {
    try {
        const { id } = req.params
        await careersService.deleteJob(id)
        res.json({ success: true, message: "Job deleted" })
    }
    catch (err) {
        CatchError(err, res, "Failed to delete job")
    }
}

export const submitApplication = async (req, res) => {
    try {
        const application = await careersService.createJobApplication(req.body)
        res.status(201).json({ success: true, message: "Application submitted successfully", application })
    }
    catch (err) {
        CatchError(err, res, "Failed to submit application")
    }
}

export const getAllApplications = async (req, res) => {
    try {
        const applications = await careersService.getAllJobApplications()
        res.json(applications)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch applications")
    }
}

export const updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        const application = await careersService.updateJobApplicationStatus(id, status)
        if (!application) throw TryError("Application not found", 404)
        res.json({ success: true, application })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}