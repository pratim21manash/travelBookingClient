import { Schema, model } from 'mongoose'

const blogPostSchema = new Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: 'Admin' },
    category: { type: String, required: true },
    image: { type: String },
    tags: [String],
    views: { type: Number, default: 0 },
    status: {
        type: String,
        enum: ['Published', 'Draft', 'Archived'],
        default: 'Draft'
    },
    publishedAt: { type: Date }
}, { timestamps: true })

export const BlogPost = model('BlogPost', blogPostSchema)