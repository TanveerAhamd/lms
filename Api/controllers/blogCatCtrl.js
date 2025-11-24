
const BlogCat = require("../models/blogCatModel");
const asyncHandler = require("express-async-handler");
const slugify = require("slugify"); // Ensure you have installed slugify package is used for seofriendly
const validateMongodbId = require("../config/validateMongoDbid");

// create or post BlogCat
const postBlogCategory = asyncHandler(async (req, res) => {
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const postBlogCat = await BlogCat.create(req.body);
        res.status(200).json({
            status: true,
            message: "Blog Category created!",
            postBlogCat
        })
    } catch (error) {
        throw new Error(error);
    }
});
// get all BlogCat

const getAllBlogCategories = asyncHandler(async (req, res) => {
    try {
        const allblogcat = await BlogCat.find();
        res.status(200).json({
            status: true,
            message: " All Blogs Category is Fetched!",
            allblogcat
        });
    } catch (error) {
        throw new Error(error);
    }
})

//update a BlogCat
const updateABlogCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        if(req.body.title){
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const updateBlogCat = await BlogCat.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({
            status: true,
            message: "Blog Category is Updated!",
            updateBlogCat
        });
    } catch (error) {
        throw new Error(error);
    }
});

// get A BlogCat
const getABlogCat = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    // validateMongodbId(id);
    try {
        const findBlogCat = await BlogCat.find({slug:slug});
        res.status(200).json({
            status: true,
            message: " Blog Category Found!",
            findBlogCat
        });

    } catch (error) {
        throw new Error(error);
    }
});

// delete A BlogCat

const deleteABlogCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        const deleteBlogCat = await BlogCat.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Blogs Category Deleted Successfully",
            deleteBlogCat
        });

    } catch (error) {
        throw new Error(error);
    }
})


module.exports = { postBlogCategory, getAllBlogCategories, getABlogCat, deleteABlogCat, updateABlogCat };