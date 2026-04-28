import { Router } from "express"
import { 
    getAllJobs,
    createJob,
    updateJob,
    deleteJob,
    submitApplication,
    getAllApplications,
    updateApplicationStatus
} from "../controller/careers.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"

const CareersRouter = Router()

CareersRouter.get("/jobs", getAllJobs)
CareersRouter.post("/jobs", AuthMiddleware, AdminMiddleware, createJob)
CareersRouter.put("/jobs/:id", AuthMiddleware, AdminMiddleware, updateJob)
CareersRouter.delete("/jobs/:id", AuthMiddleware, AdminMiddleware, deleteJob)
CareersRouter.post("/apply", submitApplication)
CareersRouter.get("/applications", AuthMiddleware, AdminMiddleware, getAllApplications)
CareersRouter.put("/applications/:id/status", AuthMiddleware, AdminMiddleware, updateApplicationStatus)

export default CareersRouter