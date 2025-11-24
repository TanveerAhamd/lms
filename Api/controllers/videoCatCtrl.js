const VideoCat = require("../models/videoCatModel");
const asyncHandler = require("express-async-handler");
const slugify = require("slugify"); // Ensure you have installed slugify package is used for seofriendly
const validateMongodbId = require("../config/validateMongoDbid");

// create or post VideoCat
const postVideoCategory = asyncHandler(async (req, res) => {
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const postVideoCat = await VideoCat.create(req.body);
        res.status(200).json({
            status: true,
            message: "Video Category created!",
            postVideoCat
        })
    } catch (error) {
        throw new Error(error);
    }
});
// get all VideoCat

const getAllVideoCategories = asyncHandler(async (req, res) => {
    try {
        const allblogcat = await VideoCat.find();
        res.status(200).json({
            status: true,
            message: " All Videos Category is Fetched!",
            allblogcat
        });
    } catch (error) {
        throw new Error(error);
    }
})

//update a VideoCat
const updateAVideoCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        if(req.body.title){
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const updateVideoCat = await VideoCat.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({
            status: true,
            message: "Video Category is Updated!",
            updateVideoCat
        });
    } catch (error) {
        throw new Error(error);
    }
});

// get A VideoCat
const getAVideoCat = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    // validateMongodbId(id);
    try {
        const findVideoCat = await VideoCat.find({slug:slug});
        res.status(200).json({
            status: true,
            message: " Video Category Found!",
            findVideoCat
        });
    } catch (error) {
        throw new Error(error);
    }
});

// delete A VideoCat

const deleteAVideoCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        const deleteVideoCat = await VideoCat.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Videos Category Deleted Successfully",
            deleteVideoCat
        });
    } catch (error) {
        throw new Error(error);
    }
})


module.exports = { postVideoCategory, getAllVideoCategories, getAVideoCat, deleteAVideoCat, updateAVideoCat };