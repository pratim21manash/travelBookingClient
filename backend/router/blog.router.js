import { Router } from "express"
import { 
    createPost,
    getAllPosts,
    getPublishedPosts,
    getPostBySlug,
    updatePost,
    updatePostStatus,
    deletePost
} from "../controller/blog.controller.js"
import AuthMiddleware, { AdminMiddleware } from "../middleware/auth.middleware.js"
import { uploadBlogImage } from "../middleware/upload.middleware.js"

const BlogRouter = Router()

BlogRouter.get("/posts", getPublishedPosts)
BlogRouter.get("/posts/all", AuthMiddleware, AdminMiddleware, getAllPosts)
BlogRouter.get("/posts/:slug", getPostBySlug)
BlogRouter.post("/posts", AuthMiddleware, AdminMiddleware, uploadBlogImage, createPost)
BlogRouter.put("/posts/:id", AuthMiddleware, AdminMiddleware, uploadBlogImage, updatePost)
BlogRouter.put("/posts/:id/status", AuthMiddleware, AdminMiddleware, updatePostStatus)
BlogRouter.delete("/posts/:id", AuthMiddleware, AdminMiddleware, deletePost)

export default BlogRouter