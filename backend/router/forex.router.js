import { Router } from "express"
import { 
    createOrder,
    getAllOrders,
    updateOrderStatus,
    getAllCurrencies,
    updateCurrency
} from "../controller/forex.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const ForexRouter = Router()

ForexRouter.post("/order", createOrder)
ForexRouter.get("/orders", AuthMiddleware, AdminMiddleware, getAllOrders)
ForexRouter.put("/orders/:id/status", AuthMiddleware, AdminMiddleware, updateOrderStatus)
ForexRouter.get("/currencies", getAllCurrencies)
ForexRouter.put("/currencies/:id", AuthMiddleware, AdminMiddleware, updateCurrency)

export default ForexRouter