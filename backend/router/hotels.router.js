import { Router } from "express"
import { 
    createBooking,
    getAllBookings,
    updateBookingStatus,
    getAllProperties,
    createProperty,
    updateProperty,
    deleteProperty
} from "../controller/hotels.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const HotelsRouter = Router()

HotelsRouter.post("/booking", createBooking)
HotelsRouter.get("/bookings", AuthMiddleware, AdminMiddleware, getAllBookings)
HotelsRouter.put("/bookings/:id/status", AuthMiddleware, AdminMiddleware, updateBookingStatus)
HotelsRouter.get("/properties", getAllProperties)
HotelsRouter.post("/properties", AuthMiddleware, AdminMiddleware, createProperty)
HotelsRouter.put("/properties/:id", AuthMiddleware, AdminMiddleware, updateProperty)
HotelsRouter.delete("/properties/:id", AuthMiddleware, AdminMiddleware, deleteProperty)

export default HotelsRouter