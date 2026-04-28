import * as pressService from "../service/press.service.js"
import { CatchError, TryError } from "../util/error.js"

export const getAllPressReleases = async (req, res) => {
    try {
        const releases = await pressService.getAllPressReleases()
        res.json(releases)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch press releases")
    }
}

export const createPressRelease = async (req, res) => {
    try {
        const release = await pressService.createPressRelease(req.body)
        res.status(201).json({ success: true, release })
    }
    catch (err) {
        CatchError(err, res, "Failed to create press release")
    }
}

export const updatePressRelease = async (req, res) => {
    try {
        const { id } = req.params
        const release = await pressService.updatePressRelease(id, req.body)
        if (!release) throw TryError("Press release not found", 404)
        res.json({ success: true, release })
    }
    catch (err) {
        CatchError(err, res, "Failed to update press release")
    }
}

export const deletePressRelease = async (req, res) => {
    try {
        const { id } = req.params
        await pressService.deletePressRelease(id)
        res.json({ success: true, message: "Press release deleted" })
    }
    catch (err) {
        CatchError(err, res, "Failed to delete press release")
    }
}

export const getAllMediaCoverage = async (req, res) => {
    try {
        const coverage = await pressService.getAllMediaCoverage()
        res.json(coverage)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch media coverage")
    }
}

export const createMediaCoverage = async (req, res) => {
    try {
        const coverage = await pressService.createMediaCoverage(req.body)
        res.status(201).json({ success: true, coverage })
    }
    catch (err) {
        CatchError(err, res, "Failed to create media coverage")
    }
}