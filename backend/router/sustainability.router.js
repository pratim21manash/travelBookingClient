import { Router } from "express"
import { 
    createPledge,
    getAllPledges,
    getStats,
    updateStat
} from "../controller/sustainability.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const SustainabilityRouter = Router()

SustainabilityRouter.post("/pledge", createPledge)
SustainabilityRouter.get("/pledges", AuthMiddleware, AdminMiddleware, getAllPledges)
SustainabilityRouter.get("/stats", getStats)
SustainabilityRouter.put("/stats/:id", AuthMiddleware, AdminMiddleware, updateStat)

export default SustainabilityRouter