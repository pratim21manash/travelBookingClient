import { Router } from "express"
import { signup, login, logout, getMe } from "../controller/auth.controller.js"
import AuthMiddleware from "../middleware/auth.middleware.js"

const AuthRouter = Router()

AuthRouter.post("/signup", signup)
AuthRouter.post("/signin", login)
AuthRouter.post("/login", login)
AuthRouter.post("/logout", logout)
AuthRouter.get("/me", AuthMiddleware, getMe)

export default AuthRouter