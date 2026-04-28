import * as contactService from "../service/contact.service.js"
import { CatchError, TryError } from "../util/error.js"

export const submitContactForm = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, inquiryType, message } = req.body
        const fullName = `${firstName} ${lastName}`.trim()
        
        const contactData = {
            name: fullName,
            email,
            phone,
            subject: inquiryType,
            message
        }
        
        const contact = await contactService.createContactMessage(contactData)
        res.status(201).json({ success: true, message: "Message sent successfully", contact })
    }
    catch (err) {
        CatchError(err, res, "Failed to send message")
    }
}

export const getAllMessages = async (req, res) => {
    try {
        const messages = await contactService.getAllContactMessages()
        res.json(messages)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch messages")
    }
}

export const updateMessageStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        const message = await contactService.updateContactMessageStatus(id, status)
        if (!message) throw TryError("Message not found", 404)
        res.json({ success: true, message })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}