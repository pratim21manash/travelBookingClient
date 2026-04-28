import { CatchError, TryError } from '../util/error.js'

export const SuperAdminMiddleware = async (req, res, next) => {
    try {
        if (req.user.role !== 'super_admin')
            throw TryError("Super Admin access required", 403)
        
        next()
    }
    catch (err) {
        CatchError(err, res, "Super Admin access required")
    }
}

export const AdminOrSuperAdminMiddleware = async (req, res, next) => {
    try {
        if (req.user.role !== 'admin' && req.user.role !== 'super_admin')
            throw TryError("Admin access required", 403)
        
        next()
    }
    catch (err) {
        CatchError(err, res, "Admin access required")
    }
}