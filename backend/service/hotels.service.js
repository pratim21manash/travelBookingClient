import { HotelBooking, HotelProperty } from "../model/hotel.model.js"

export const createHotelBooking = async (bookingData) => {
    const booking = new HotelBooking(bookingData)
    return await booking.save()
}

export const getAllHotelBookings = async () => {
    return await HotelBooking.find().sort({ createdAt: -1 })
}

export const updateHotelBookingStatus = async (id, status) => {
    return await HotelBooking.findByIdAndUpdate(id, { status }, { new: true })
}

export const getAllHotelProperties = async () => {
    return await HotelProperty.find({ isActive: true })
}

export const createHotelProperty = async (propertyData) => {
    const property = new HotelProperty(propertyData)
    return await property.save()
}

export const updateHotelProperty = async (id, propertyData) => {
    return await HotelProperty.findByIdAndUpdate(id, propertyData, { new: true })
}

export const deleteHotelProperty = async (id) => {
    return await HotelProperty.findByIdAndDelete(id)
}