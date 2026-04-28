import jwt from 'jsonwebtoken'
import { CatchError, TryError } from '../util/error.js'

const AuthMiddleware = async (req, res, next) => {
    try {
        const accessToken = req.cookies.accessToken
        
        if (!accessToken)
            throw TryError("Unauthorized", 401)
        
        const decoded = jwt.verify(accessToken, process.env.JWT_SECRET)
        req.user = decoded
        
        next()
    }
    catch (err) {
        CatchError(err, res, "Unauthorized")
    }
}

export const AdminMiddleware = async (req, res, next) => {
    try {
        if (req.user.role !== 'admin' && req.user.role !== 'super_admin')
            throw TryError("Admin access required", 403)
        
        next()
    }
    catch (err) {
        CatchError(err, res, "Admin access required")
    }
}

export default AuthMiddleware