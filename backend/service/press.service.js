import { PressRelease, MediaCoverage } from "../model/press.model.js"

export const getAllPressReleases = async () => {
    return await PressRelease.find({ isActive: true }).sort({ date: -1 })
}

export const createPressRelease = async (releaseData) => {
    const release = new PressRelease(releaseData)
    return await release.save()
}

export const updatePressRelease = async (id, releaseData) => {
    return await PressRelease.findByIdAndUpdate(id, releaseData, { new: true })
}

export const deletePressRelease = async (id) => {
    return await PressRelease.findByIdAndDelete(id)
}

export const getAllMediaCoverage = async () => {
    return await MediaCoverage.find().sort({ createdAt: -1 })
}

export const createMediaCoverage = async (coverageData) => {
    const coverage = new MediaCoverage(coverageData)
    return await coverage.save()
}