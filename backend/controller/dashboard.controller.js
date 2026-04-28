import * as dashboardService from "../service/dashboard.service.js"
import { CatchError } from "../util/error.js"

export const getDashboardStats = async (req, res) => {
    try {
        const stats = await dashboardService.getDashboardStats()
        res.json(stats)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch dashboard stats")
    }
}