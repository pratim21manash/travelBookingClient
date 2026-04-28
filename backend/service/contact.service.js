import { ContactMessage } from "../model/contact.model.js"
import { v4 as uuid } from 'uuid'

export const createContactMessage = async (messageData) => {
    const message = new ContactMessage({
        id: uuid().slice(0, 8),
        ...messageData,
        status: 'New'
    })
    return await message.save()
}

export const getAllContactMessages = async () => {
    return await ContactMessage.find().sort({ createdAt: -1 })
}

export const updateContactMessageStatus = async (id, status) => {
    return await ContactMessage.findOneAndUpdate(
        { id },
        { status },
        { new: true }
    )
}

export const getContactMessageById = async (id) => {
    return await ContactMessage.findOne({ id })
}