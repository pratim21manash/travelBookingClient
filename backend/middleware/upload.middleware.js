import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath = 'uploads/'
        
        if (file.fieldname === 'blogImage' || file.fieldname === 'image') {
            uploadPath += 'blogs/'
        } else if (file.fieldname === 'packageImage') {
            uploadPath += 'packages/'
        } else {
            uploadPath += 'profiles/'
        }
        
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true })
        }
        
        cb(null, uploadPath)
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, uniqueSuffix + path.extname(file.originalname))
    }
})

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)
    
    if (mimetype && extname) {
        return cb(null, true)
    } else {
        cb(new Error('Only images are allowed'))
    }
}

export const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: fileFilter
})

export const uploadBlogImage = upload.single('image')
export const uploadPackageImage = upload.single('image')
export const uploadProfileImage = upload.single('profileImage')