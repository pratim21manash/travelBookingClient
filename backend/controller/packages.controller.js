import * as packagesService from "../service/packages.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createBooking = async (req, res) => {
    try {
        const booking = await packagesService.createPackageBooking(req.body)
        res.status(201).json({ success: true, message: "Package booked successfully", booking })
    }
    catch (err) {
        CatchError(err, res, "Failed to create booking")
    }
}

export const getAllBookings = async (req, res) => {
    try {
        const bookings = await packagesService.getAllPackageBookings()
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
        const booking = await packagesService.updatePackageBookingStatus(id, status)
        if (!booking) throw TryError("Booking not found", 404)
        res.json({ success: true, booking })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}

export const getAllPackages = async (req, res) => {
    try {
        const packages = await packagesService.getAllCuratedPackages()
        res.json(packages)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch packages")
    }
}

export const createPackage = async (req, res) => {
    try {
        const pkg = await packagesService.createCuratedPackage(req.body)
        res.status(201).json({ success: true, package: pkg })
    }
    catch (err) {
        CatchError(err, res, "Failed to create package")
    }
}

export const updatePackage = async (req, res) => {
    try {
        const { id } = req.params
        const pkg = await packagesService.updateCuratedPackage(id, req.body)
        if (!pkg) throw TryError("Package not found", 404)
        res.json({ success: true, package: pkg })
    }
    catch (err) {
        CatchError(err, res, "Failed to update package")
    }
}

export const deletePackage = async (req, res) => {
    try {
        const { id } = req.params
        await packagesService.deleteCuratedPackage(id)
        res.json({ success: true, message: "Package deleted" })
    }
    catch (err) {
        CatchError(err, res, "Failed to delete package")
    }
}