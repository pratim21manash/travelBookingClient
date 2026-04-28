import { Router } from "express"
import { 
    getAllPressReleases,
    createPressRelease,
    updatePressRelease,
    deletePressRelease,
    getAllMediaCoverage,
    createMediaCoverage
} from "../controller/press.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const PressRouter = Router()

PressRouter.get("/releases", getAllPressReleases)
PressRouter.post("/releases", AuthMiddleware, AdminMiddleware, createPressRelease)
PressRouter.put("/releases/:id", AuthMiddleware, AdminMiddleware, updatePressRelease)
PressRouter.delete("/releases/:id", AuthMiddleware, AdminMiddleware, deletePressRelease)
PressRouter.get("/coverage", getAllMediaCoverage)
PressRouter.post("/coverage", AuthMiddleware, AdminMiddleware, createMediaCoverage)

export default PressRouter