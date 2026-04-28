import { FlightInquiry, FlightRoute } from "../model/flight.model.js"

export const createFlightInquiry = async (inquiryData) => {
    const inquiry = new FlightInquiry(inquiryData)
    return await inquiry.save()
}

export const getAllFlightInquiries = async () => {
    return await FlightInquiry.find().sort({ createdAt: -1 })
}

export const updateFlightInquiryStatus = async (id, status) => {
    return await FlightInquiry.findByIdAndUpdate(id, { status }, { new: true })
}

export const getAllFlightRoutes = async () => {
    return await FlightRoute.find().sort({ createdAt: -1 })
}

export const createFlightRoute = async (routeData) => {
    const route = new FlightRoute(routeData)
    return await route.save()
}

export const updateFlightRoute = async (id, routeData) => {
    return await FlightRoute.findByIdAndUpdate(id, routeData, { new: true })
}

export const deleteFlightRoute = async (id) => {
    return await FlightRoute.findByIdAndDelete(id)
}