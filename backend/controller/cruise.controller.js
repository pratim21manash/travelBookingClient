import * as cruiseService from "../service/cruise.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createBooking = async (req, res) => {
    try {
        const booking = await cruiseService.createCruiseBooking(req.body)
        res.status(201).json({ success: true, message: "Cruise booked successfully", booking })
    }
    catch (err) {
        CatchError(err, res, "Failed to create booking")
    }
}

export const getAllBookings = async (req, res) => {
    try {
        const bookings = await cruiseService.getAllCruiseBookings()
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
        const booking = await cruiseService.updateCruiseBookingStatus(id, status)
        if (!booking) throw TryError("Booking not found", 404)
        res.json({ success: true, booking })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}

export const getAllListings = async (req, res) => {
    try {
        const listings = await cruiseService.getAllCruiseListings()
        res.json(listings)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch listings")
    }
}

export const createListing = async (req, res) => {
    try {
        const listing = await cruiseService.createCruiseListing(req.body)
        res.status(201).json({ success: true, listing })
    }
    catch (err) {
        CatchError(err, res, "Failed to create listing")
    }
}

export const updateListing = async (req, res) => {
    try {
        const { id } = req.params
        const listing = await cruiseService.updateCruiseListing(id, req.body)
        if (!listing) throw TryError("Listing not found", 404)
        res.json({ success: true, listing })
    }
    catch (err) {
        CatchError(err, res, "Failed to update listing")
    }
}