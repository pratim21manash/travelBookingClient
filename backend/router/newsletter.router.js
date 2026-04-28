import { Router } from "express"
import { subscribe, getAllSubscribers, unsubscribe } from "../controller/newsletter.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const NewsletterRouter = Router()

NewsletterRouter.post("/subscribe", subscribe)
NewsletterRouter.get("/subscribers", AuthMiddleware, AdminMiddleware, getAllSubscribers)
NewsletterRouter.delete("/unsubscribe/:email", unsubscribe)

export default NewsletterRouter