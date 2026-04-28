import { ForexOrder, ForexCurrency } from "../model/forex.model.js"

export const createForexOrder = async (orderData) => {
    const order = new ForexOrder(orderData)
    return await order.save()
}

export const getAllForexOrders = async () => {
    return await ForexOrder.find().sort({ createdAt: -1 })
}

export const updateForexOrderStatus = async (id, status) => {
    return await ForexOrder.findByIdAndUpdate(id, { status }, { new: true })
}

export const getAllForexCurrencies = async () => {
    return await ForexCurrency.find({ isActive: true })
}

export const updateForexCurrency = async (id, currencyData) => {
    return await ForexCurrency.findByIdAndUpdate(id, currencyData, { new: true })
}