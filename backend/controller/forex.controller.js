import * as forexService from "../service/forex.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createOrder = async (req, res) => {
    try {
        const order = await forexService.createForexOrder(req.body)
        res.status(201).json({ success: true, message: "Forex order placed successfully", order })
    }
    catch (err) {
        CatchError(err, res, "Failed to create order")
    }
}

export const getAllOrders = async (req, res) => {
    try {
        const orders = await forexService.getAllForexOrders()
        res.json(orders)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch orders")
    }
}

export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        const order = await forexService.updateForexOrderStatus(id, status)
        if (!order) throw TryError("Order not found", 404)
        res.json({ success: true, order })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}

export const getAllCurrencies = async (req, res) => {
    try {
        const currencies = await forexService.getAllForexCurrencies()
        res.json(currencies)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch currencies")
    }
}

export const updateCurrency = async (req, res) => {
    try {
        const { id } = req.params
        const currency = await forexService.updateForexCurrency(id, req.body)
        if (!currency) throw TryError("Currency not found", 404)
        res.json({ success: true, currency })
    }
    catch (err) {
        CatchError(err, res, "Failed to update currency")
    }
}