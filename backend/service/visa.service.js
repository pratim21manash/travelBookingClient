import { VisaInquiry, VisaCountry } from "../model/visa.model.js"

export const createVisaInquiry = async (inquiryData) => {
    const inquiry = new VisaInquiry(inquiryData)
    return await inquiry.save()
}

export const getAllVisaInquiries = async () => {
    return await VisaInquiry.find().sort({ createdAt: -1 })
}

export const updateVisaInquiryStatus = async (id, status) => {
    return await VisaInquiry.findByIdAndUpdate(id, { status }, { new: true })
}

export const getAllVisaCountries = async () => {
    return await VisaCountry.find({ isActive: true })
}

export const createVisaCountry = async (countryData) => {
    const country = new VisaCountry(countryData)
    return await country.save()
}

export const updateVisaCountry = async (id, countryData) => {
    return await VisaCountry.findByIdAndUpdate(id, countryData, { new: true })
}