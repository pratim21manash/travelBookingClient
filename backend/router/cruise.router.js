import { Router } from "express"
import { 
    createBooking,
    getAllBookings,
    updateBookingStatus,
    getAllListings,
    createListing,
    updateListing
} from "../controller/cruise.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const CruiseRouter = Router()

CruiseRouter.post("/booking", createBooking)
CruiseRouter.get("/bookings", AuthMiddleware, AdminMiddleware, getAllBookings)
CruiseRouter.put("/bookings/:id/status", AuthMiddleware, AdminMiddleware, updateBookingStatus)
CruiseRouter.get("/listings", getAllListings)
CruiseRouter.post("/listings", AuthMiddleware, AdminMiddleware, createListing)
CruiseRouter.put("/listings/:id", AuthMiddleware, AdminMiddleware, updateListing)

export default CruiseRouter