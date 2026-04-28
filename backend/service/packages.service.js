import { PackageBooking, CuratedPackage } from "../model/package.model.js"

export const createPackageBooking = async (bookingData) => {
    const booking = new PackageBooking(bookingData)
    return await booking.save()
}

export const getAllPackageBookings = async () => {
    return await PackageBooking.find().sort({ createdAt: -1 })
}

export const updatePackageBookingStatus = async (id, status) => {
    return await PackageBooking.findByIdAndUpdate(id, { status }, { new: true })
}

export const getAllCuratedPackages = async () => {
    return await CuratedPackage.find({ isActive: true }).sort({ createdAt: -1 })
}

export const createCuratedPackage = async (packageData) => {
    const pkg = new CuratedPackage(packageData)
    return await pkg.save()
}

export const updateCuratedPackage = async (id, packageData) => {
    return await CuratedPackage.findByIdAndUpdate(id, packageData, { new: true })
}

export const deleteCuratedPackage = async (id) => {
    return await CuratedPackage.findByIdAndDelete(id)
}