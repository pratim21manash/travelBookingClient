import * as authService from "../service/auth.service.js"
import { CatchError, TryError } from "../util/error.js"

export const signup = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body
        
        const existingUser = await authService.findUserByEmail(email)
        if (existingUser)
            throw TryError("Email already exists", 400)
        
        const user = await authService.createUser({ name, email, password, phone })
        
        const payload = { id: user._id, email: user.email, role: user.role }
        const { accessToken, refreshToken } = authService.generateToken(payload)
        
        await authService.updateUserRefreshToken(user._id, refreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
        
        res.cookie("accessToken", accessToken, authService.getCookieOptions(false))
        res.cookie("refreshToken", refreshToken, authService.getCookieOptions(true))
        res.status(201).json({ 
            message: "Signup success",
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        })
    }
    catch (err) {
        CatchError(err, res, "Signup failed")
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        
        const user = await authService.findUserByEmail(email)
        if (!user) throw TryError("Invalid credentials", 401)
        
        const isMatch = await authService.comparePassword(password, user.password)
        if (!isMatch) throw TryError("Invalid credentials", 401)
        
        const payload = { id: user._id, email: user.email, role: user.role }
        const { accessToken, refreshToken } = authService.generateToken(payload)
        
        await authService.updateUserRefreshToken(user._id, refreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
        
        res.cookie("accessToken", accessToken, authService.getCookieOptions(false))
        res.cookie("refreshToken", refreshToken, authService.getCookieOptions(true))
        res.json({ 
            message: "Login success",
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        })
    }
    catch (err) {
        CatchError(err, res, "Login failed")
    }
}

export const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken
        if (refreshToken) {
            await authService.clearUserRefreshToken(refreshToken)
        }
        res.clearCookie("accessToken", { path: '/' })
        res.clearCookie("refreshToken", { path: '/' })
        res.json({ message: "Logout success" })
    }
    catch (err) {
        CatchError(err, res, "Logout failed")
    }
}

export const getMe = async (req, res) => {
    try {
        const accessToken = req.cookies.accessToken
        if (!accessToken) throw TryError("Not authenticated", 401)
        
        const decoded = authService.verifyAccessToken(accessToken)
        const user = await authService.findUserByEmail(decoded.email)
        res.json({ id: user._id, name: user.name, email: user.email, role: user.role })
    }
    catch (err) {
        CatchError(err, res, "Not authenticated")
    }
}