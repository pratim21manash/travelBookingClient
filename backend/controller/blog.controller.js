import * as blogService from "../service/blog.service.js"
import { CatchError, TryError } from "../util/error.js"

export const createPost = async (req, res) => {
    try {
        const postData = req.body
        if (req.file) {
            postData.image = `/uploads/blogs/${req.file.filename}`
        }
        const post = await blogService.createBlogPost(postData)
        res.status(201).json({ success: true, post })
    }
    catch (err) {
        CatchError(err, res, "Failed to create post")
    }
}

export const getAllPosts = async (req, res) => {
    try {
        const posts = await blogService.getAllBlogPosts()
        res.json(posts)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch posts")
    }
}

export const getPublishedPosts = async (req, res) => {
    try {
        const posts = await blogService.getPublishedBlogPosts()
        res.json(posts)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch posts")
    }
}

export const getPostBySlug = async (req, res) => {
    try {
        const { slug } = req.params
        const post = await blogService.getBlogPostBySlug(slug)
        if (!post) throw TryError("Post not found", 404)
        res.json(post)
    }
    catch (err) {
        CatchError(err, res, "Failed to fetch post")
    }
}

export const updatePost = async (req, res) => {
    try {
        const { id } = req.params
        const postData = req.body
        if (req.file) {
            postData.image = `/uploads/blogs/${req.file.filename}`
        }
        const post = await blogService.updateBlogPost(id, postData)
        if (!post) throw TryError("Post not found", 404)
        res.json({ success: true, post })
    }
    catch (err) {
        CatchError(err, res, "Failed to update post")
    }
}

export const updatePostStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        const post = await blogService.updateBlogPostStatus(id, status)
        if (!post) throw TryError("Post not found", 404)
        res.json({ success: true, post })
    }
    catch (err) {
        CatchError(err, res, "Failed to update status")
    }
}

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params
        await blogService.deleteBlogPost(id)
        res.json({ success: true, message: "Post deleted" })
    }
    catch (err) {
        CatchError(err, res, "Failed to delete post")
    }
}