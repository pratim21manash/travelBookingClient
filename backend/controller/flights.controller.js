import * as flightsService from "../service/flights.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createInquiry = async (req, res) => {
    try {
        const inquiry = await flightsService.createFlightInquiry(req.body)
        res.status(201).json({ success: true, message: "Inquiry sent successfully", inquiry })
    }
    catch (err) {
        CatchError(err, res, "Failed to send inquiry")
    }
}

export const getAllInquiries = async (req, res) => {
    try {
        const inquiries = await flightsService.getAllFlightInquiries()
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
        const inquiry = await flightsService.updateFlightInquiryStatus(id, status)
        if (!inquiry) throw TryError("Inquiry not found", 404)
        res.json({ success: true, inquiry })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}

export const getAllRoutes = async (req, res) => {
    try {
        const routes = await flightsService.getAllFlightRoutes()
        res.json(routes)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch routes")
    }
}

export const createRoute = async (req, res) => {
    try {
        const route = await flightsService.createFlightRoute(req.body)
        res.status(201).json({ success: true, route })
    }
    catch (err) {
        CatchError(err, res, "Failed to create route")
    }
}

export const updateRoute = async (req, res) => {
    try {
        const { id } = req.params
        const route = await flightsService.updateFlightRoute(id, req.body)
        if (!route) throw TryError("Route not found", 404)
        res.json({ success: true, route })
    }
    catch (err) {
        CatchError(err, res, "Failed to update route")
    }
}

export const deleteRoute = async (req, res) => {
    try {
        const { id } = req.params
        await flightsService.deleteFlightRoute(id)
        res.json({ success: true, message: "Route deleted" })
    }
    catch (err) {
        CatchError(err, res, "Failed to delete route")
    }
}