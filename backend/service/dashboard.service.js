import { FlightInquiry } from "../model/flight.model.js"
import { HotelBooking } from "../model/hotel.model.js"
import { VisaInquiry } from "../model/visa.model.js"
import { CruiseBooking } from "../model/cruise.model.js"
import { PackageBooking } from "../model/package.model.js"
import { ForexOrder } from "../model/forex.model.js"
import { ContactMessage } from "../model/contact.model.js"
import { JobApplication } from "../model/career.model.js"
import AuthModel from "../model/auth.model.js"

export const getDashboardStats = async () => {
    const totalUsers = await AuthModel.countDocuments()
    const flightInquiries = await FlightInquiry.countDocuments()
    const hotelBookings = await HotelBooking.countDocuments()
    const visaInquiries = await VisaInquiry.countDocuments()
    const cruiseBookings = await CruiseBooking.countDocuments()
    const packageBookings = await PackageBooking.countDocuments()
    const forexOrders = await ForexOrder.countDocuments()
    const contactMessages = await ContactMessage.countDocuments()
    const jobApplications = await JobApplication.countDocuments()

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const todayBookings = await PackageBooking.countDocuments({
        createdAt: { $gte: today, $lt: tomorrow }
    })

    const recentInquiries = await FlightInquiry.find()
        .sort({ createdAt: -1 })
        .limit(5)

    return {
        totalUsers,
        flightInquiries,
        hotelBookings,
        visaInquiries,
        cruiseBookings,
        packageBookings,
        forexOrders,
        contactMessages,
        jobApplications,
        todayBookings,
        recentInquiries
    }
}