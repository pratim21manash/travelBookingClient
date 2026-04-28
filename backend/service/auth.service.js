import AuthModel from "../model/auth.model.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { v4 as uuid } from 'uuid'
import moment from 'moment'

export const generateToken = (payload) => {
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' })
    const refreshToken = uuid()
    return { accessToken, refreshToken }
}

export const getCookieOptions = (isRefresh = false) => {
    const sevenDaysInMs = (7 * 24 * 60 * 60) * 1000
    const isProduction = process.env.NODE_ENV === 'production'
    return {
        httpOnly: true,
        maxAge: isRefresh ? sevenDaysInMs : 15 * 60 * 1000,
        secure: isProduction,
        sameSite: isProduction ? 'lax' : 'none',
        path: '/'
    }
}

export const findUserByEmail = async (email) => {
    return await AuthModel.findOne({ email })
}

export const createUser = async (userData) => {
    return await AuthModel.create(userData)
}

export const updateUserRefreshToken = async (userId, refreshToken, expiry) => {
    return await AuthModel.updateOne(
        { _id: userId },
        { $set: { refreshToken, expiry } }
    )
}

export const findUserByRefreshToken = async (refreshToken) => {
    return await AuthModel.findOne({ refreshToken })
}

export const clearUserRefreshToken = async (refreshToken) => {
    return await AuthModel.updateOne(
        { refreshToken },
        { $set: { refreshToken: null, expiry: null } }
    )
}

export const verifyAccessToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET)
}

export const hashPassword = async (password) => {
    return await bcrypt.hash(password, 12)
}

export const comparePassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword)
}