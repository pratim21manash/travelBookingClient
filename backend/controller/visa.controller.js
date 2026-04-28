import * as visaService from "../service/visa.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createInquiry = async (req, res) => {
    try {
        const inquiry = await visaService.createVisaInquiry(req.body)
        res.status(201).json({ success: true, message: "Visa inquiry sent successfully", inquiry })
    }
    catch (err) {
        CatchError(err, res, "Failed to send inquiry")
    }
}

export const getAllInquiries = async (req, res) => {
    try {
        const inquiries = await visaService.getAllVisaInquiries()
        res.json(inquiries)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch inquiries")
    }
}

export const updateInquiryStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        const inquiry = await visaService.updateVisaInquiryStatus(id, status)
        if (!inquiry) throw TryError("Inquiry not found", 404)
        res.json({ success: true, inquiry })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}

export const getAllCountries = async (req, res) => {
    try {
        const countries = await visaService.getAllVisaCountries()
        res.json(countries)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch countries")
    }
}

export const createCountry = async (req, res) => {
    try {
        const country = await visaService.createVisaCountry(req.body)
        res.status(201).json({ success: true, country })
    }
    catch (err) {
        CatchError(err, res, "Failed to create country")
    }
}

export const updateCountry = async (req, res) => {
    try {
        const { id } = req.params
        const country = await visaService.updateVisaCountry(id, req.body)
        if (!country) throw TryError("Country not found", 404)
        res.json({ success: true, country })
    }
    catch (err) {
        CatchError(err, res, "Failed to update country")
    }
}