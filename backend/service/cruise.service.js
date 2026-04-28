import { CruiseBooking, CruiseListing } from "../model/cruise.model.js"

export const createCruiseBooking = async (bookingData) => {
    const booking = new CruiseBooking(bookingData)
    return await booking.save()
}

export const getAllCruiseBookings = async () => {
    return await CruiseBooking.find().sort({ createdAt: -1 })
}

export const updateCruiseBookingStatus = async (id, status) => {
    return await CruiseBooking.findByIdAndUpdate(id, { status }, { new: true })
}

export const getAllCruiseListings = async () => {
    return await CruiseListing.find({ isActive: true })
}

export const createCruiseListing = async (listingData) => {
    const listing = new CruiseListing(listingData)
    return await listing.save()
}

export const updateCruiseListing = async (id, listingData) => {
    return await CruiseListing.findByIdAndUpdate(id, listingData, { new: true })
}