import { Router } from "express"
import { 
    createInquiry,
    getAllInquiries,
    updateInquiryStatus,
    getAllCountries,
    createCountry,
    updateCountry
} from "../controller/visa.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const VisaRouter = Router()

VisaRouter.post("/inquiry", createInquiry)
VisaRouter.get("/inquiries", AuthMiddleware, AdminMiddleware, getAllInquiries)
VisaRouter.put("/inquiries/:id/status", AuthMiddleware, AdminMiddleware, updateInquiryStatus)
VisaRouter.get("/countries", getAllCountries)
VisaRouter.post("/countries", AuthMiddleware, AdminMiddleware, createCountry)
VisaRouter.put("/countries/:id", AuthMiddleware, AdminMiddleware, updateCountry)

export default VisaRouter