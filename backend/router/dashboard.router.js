import { Router } from "express"
import { getDashboardStats } from "../controller/dashboard.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const DashboardRouter = Router()

DashboardRouter.get("/stats", AuthMiddleware, AdminMiddleware, getDashboardStats)

export default DashboardRouter