import { Router } from "express"
import { 
    submitContactForm,
    getAllMessages,
    updateMessageStatus
} from "../controller/contact.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const ContactRouter = Router()

ContactRouter.post("/message", submitContactForm)
ContactRouter.get("/messages", AuthMiddleware, AdminMiddleware, getAllMessages)
ContactRouter.put("/messages/:id/status", AuthMiddleware, AdminMiddleware, updateMessageStatus)

export default ContactRouter