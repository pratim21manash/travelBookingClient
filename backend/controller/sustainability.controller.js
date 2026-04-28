import * as sustainabilityService from "../service/sustainability.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createPledge = async (req, res) => {
    try {
        const pledge = await sustainabilityService.createSustainabilityPledge(req.body)
        res.status(201).json({ success: true, message: "Thank you for your pledge!", pledge })
    }
    catch (err) {
        CatchError(err, res, "Failed to create pledge")
    }
}

export const getAllPledges = async (req, res) => {
    try {
        const pledges = await sustainabilityService.getAllSustainabilityPledges()
        res.json(pledges)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch pledges")
    }
}

export const getStats = async (req, res) => {
    try {
        const stats = await sustainabilityService.getSustainabilityStats()
        res.json(stats)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch stats")
    }
}

export const updateStat = async (req, res) => {
    try {
        const { id } = req.params
        const stat = await sustainabilityService.updateSustainabilityStat(id, req.body)
        if (!stat) throw TryError("Stat not found", 404)
        res.json({ success: true, stat })
    }
    catch (err) {
        CatchError(err, res, "Failed to update stat")
    }
}