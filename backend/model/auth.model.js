import { Schema, model } from 'mongoose'
import bcrypt from 'bcrypt'

const authSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    phone: {
        type: String,
        default: ''
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'super_admin'],
        default: 'user'
    },
    refreshToken: {
        type: String,
        default: null
    },
    expiry: {
        type: Date,
        default: null
    }
}, { timestamps: true })

authSchema.pre('save', async function() {
    if(this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 12)
    }
})

const AuthModel = model('Auth', authSchema)
export default AuthModel