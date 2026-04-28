import * as hotelsService from "../service/hotels.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createBooking = async (req, res) => {
    try {
        const booking = await hotelsService.createHotelBooking(req.body)
        res.status(201).json({ success: true, message: "Booking created successfully", booking })
    }
    catch (err) {
        CatchError(err, res, "Failed to create booking")
    }
}

export const getAllBookings = async (req, res) => {
    try {
        const bookings = await hotelsService.getAllHotelBookings()
        res.json(bookings)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch bookings")
    }
}

export const updateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        const booking = await hotelsService.updateHotelBookingStatus(id, status)
        if (!booking) throw TryError("Booking not found", 404)
        res.json({ success: true, booking })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}

export const getAllProperties = async (req, res) => {
    try {
        const properties = await hotelsService.getAllHotelProperties()
        res.json(properties)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch properties")
    }
}

export const createProperty = async (req, res) => {
    try {
        const property = await hotelsService.createHotelProperty(req.body)
        res.status(201).json({ success: true, property })
    }
    catch (err) {
        CatchError(err, res, "Failed to create property")
    }
}

export const updateProperty = async (req, res) => {
    try {
        const { id } = req.params
        const property = await hotelsService.updateHotelProperty(id, req.body)
        if (!property) throw TryError("Property not found", 404)
        res.json({ success: true, property })
    }
    catch (err) {
        CatchError(err, res, "Failed to update property")
    }
}

export const deleteProperty = async (req, res) => {
    try {
        const { id } = req.params
        await hotelsService.deleteHotelProperty(id)
        res.json({ success: true, message: "Property deleted" })
    }
    catch (err) {
        CatchError(err, res, "Failed to delete property")
    }
}