import { SustainabilityPledge, SustainabilityStat } from "../model/sustainability.model.js"

export const createSustainabilityPledge = async (pledgeData) => {
    const pledge = new SustainabilityPledge(pledgeData)
    return await pledge.save()
}

export const getAllSustainabilityPledges = async () => {
    return await SustainabilityPledge.find().sort({ createdAt: -1 })
}

export const getSustainabilityStats = async () => {
    return await SustainabilityStat.find().sort({ order: 1 })
}

export const updateSustainabilityStat = async (id, statData) => {
    return await SustainabilityStat.findByIdAndUpdate(id, statData, { new: true })
}