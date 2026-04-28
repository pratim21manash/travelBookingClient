import { Router } from "express"
import { 
    createInquiry, 
    getAllInquiries, 
    updateInquiryStatus,
    getAllRoutes,
    createRoute,
    updateRoute,
    deleteRoute
} from "../controller/flights.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const FlightsRouter = Router()

// Public
FlightsRouter.post("/inquiry", createInquiry)

// Admin
FlightsRouter.get("/inquiries", AuthMiddleware, AdminMiddleware, getAllInquiries)
FlightsRouter.put("/inquiries/:id/status", AuthMiddleware, AdminMiddleware, updateInquiryStatus)
FlightsRouter.get("/routes", AuthMiddleware, AdminMiddleware, getAllRoutes)
FlightsRouter.post("/routes", AuthMiddleware, AdminMiddleware, createRoute)
FlightsRouter.put("/routes/:id", AuthMiddleware, AdminMiddleware, updateRoute)
FlightsRouter.delete("/routes/:id", AuthMiddleware, AdminMiddleware, deleteRoute)

export default FlightsRouter