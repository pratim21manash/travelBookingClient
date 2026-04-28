import { NewsletterSubscriber } from "../model/newsletter.model.js"
import { CatchError, TryError } from "../util/error.js"

export const subscribe = async (req, res) => {
    try {
        const { email } = req.body
        
        const existing = await NewsletterSubscriber.findOne({ email })
        if (existing) {
            if (!existing.isActive) {
                existing.isActive = true
                await existing.save()
                return res.json({ success: true, message: "Subscription reactivated!" })
            }
            throw TryError("Email already subscribed", 400)
        }
        
        const subscriber = new NewsletterSubscriber({ email })
        await subscriber.save()
        
        res.status(201).json({ success: true, message: "Subscribed successfully!" })
    }
    catch (err) {
        CatchError(err, res, "Failed to subscribe")
    }
}

export const getAllSubscribers = async (req, res) => {
    try {
        const subscribers = await NewsletterSubscriber.find().sort({ subscribedAt: -1 })
        res.json(subscribers)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch subscribers")
    }
}

export const unsubscribe = async (req, res) => {
    try {
        const { email } = req.params
        await NewsletterSubscriber.findOneAndUpdate(
            { email },
            { isActive: false },
            { new: true }
        )
        res.json({ success: true, message: "Unsubscribed successfully" })
    }
    catch (err) {
        CatchError(err, res, "Failed to unsubscribe")
    }
}