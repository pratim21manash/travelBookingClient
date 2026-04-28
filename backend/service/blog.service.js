import { BlogPost } from "../model/blog.model.js"

export const createBlogPost = async (postData) => {
    const post = new BlogPost(postData)
    if (postData.status === 'Published') {
        post.publishedAt = new Date()
    }
    return await post.save()
}

export const getAllBlogPosts = async () => {
    return await BlogPost.find().sort({ createdAt: -1 })
}

export const getPublishedBlogPosts = async () => {
    return await BlogPost.find({ status: 'Published' }).sort({ publishedAt: -1 })
}

export const getBlogPostBySlug = async (slug) => {
    const post = await BlogPost.findOne({ slug })
    if (post) {
        post.views += 1
        await post.save()
    }
    return post
}

export const updateBlogPost = async (id, postData) => {
    if (postData.status === 'Published' && !postData.publishedAt) {
        postData.publishedAt = new Date()
    }
    return await BlogPost.findByIdAndUpdate(id, postData, { new: true })
}

export const updateBlogPostStatus = async (id, status) => {
    const updateData = { status }
    if (status === 'Published') {
        updateData.publishedAt = new Date()
    }
    return await BlogPost.findByIdAndUpdate(id, updateData, { new: true })
}

export const deleteBlogPost = async (id) => {
    return await BlogPost.findByIdAndDelete(id)
}