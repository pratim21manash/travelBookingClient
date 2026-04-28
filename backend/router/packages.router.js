import { Router } from "express"
import { 
    createBooking,
    getAllBookings,
    updateBookingStatus,
    getAllPackages,
    createPackage,
    updatePackage,
    deletePackage
} from "../controller/packages.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const PackagesRouter = Router()

PackagesRouter.post("/booking", createBooking)
PackagesRouter.get("/bookings", AuthMiddleware, AdminMiddleware, getAllBookings)
PackagesRouter.put("/bookings/:id/status", AuthMiddleware, AdminMiddleware, updateBookingStatus)
PackagesRouter.get("/curated", getAllPackages)
PackagesRouter.post("/curated", AuthMiddleware, AdminMiddleware, createPackage)
PackagesRouter.put("/curated/:id", AuthMiddleware, AdminMiddleware, updatePackage)
PackagesRouter.delete("/curated/:id", AuthMiddleware, AdminMiddleware, deletePackage)

export default PackagesRouter