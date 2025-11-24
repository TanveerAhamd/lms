
const validateMongodbId = require("../config/validateMongoDbid");
const Blog = require("../models/blogModel");
const asyncHandler = require("express-async-handler");
const  slugify = require("slugify");


//create or post blog
const postBlog = asyncHandler(async (req, res) => {

    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const blog = await Blog.create(req.body);
        res.status(200).json({
            status : true,
            message : "Blog Posted Successfully!",
            blog
        })
    } catch (error) {
        throw new Error(error);
    }

});

// get A blog
const getABlog = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    try {
        const blog = await Blog.findOne({slug:slug});
        res.status(200).json({
            status : true,
            message : "Blog Fetched Successfully!",
            blog
        })
    } catch (error) {
        throw new Error(error);
    }
});

// get All videos
const getAllBlog = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    try {
        const blog = await Blog.find();
        res.status(200).json({
            status : true,
            message : "All Blog Fetched Successfully!",
            blog
        })
    } catch (error) {
        throw new Error(error);
    }
});

// delete A blog
const deleteABlog = asyncHandler(async (req, res) => {
    const { id } = req.params;
    try {
        const blog = await Blog.findByIdAndDelete(id);
        res.status(200).json({
            status : true,
            message : "Blog Deleted Successfully!",
            blog
        })
    } catch (error) {
        throw new Error(error);
    }
});

// update A blog
const updateABlog = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const blog = await Blog.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json({
            status : true,
            message : "Blog Updated Successfully!",
            blog
        })
    } catch (error) {
        throw new Error(error);
    }
});

module.exports = {postBlog,getABlog,getAllBlog,deleteABlog,updateABlog};
