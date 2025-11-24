
const CourseCat = require("../models/courseCatModel");
const asyncHandler = require("express-async-handler");
const slugify = require("slugify"); // Ensure you have installed slugify package is used for seofriendly
const validateMongodbId = require("../config/validateMongoDbid");

// create or post CourseCat
const postCourseCategory = asyncHandler(async (req, res) => {
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const postCourseCat = await CourseCat.create(req.body);
        res.status(200).json({
            status: true,
            message: "Course Category created!",
            postCourseCat
        })
    } catch (error) {
        throw new Error(error);
    }
});
// get all CourseCat

const getAllCourseCategories = asyncHandler(async (req, res) => {
    try {
        const allCourseCatcat = await CourseCat.find();
        res.status(200).json({
            status: true,
            message: " All Courses Category is Fetched!",
            allCourseCatcat
        });
    } catch (error) {
        throw new Error(error);
    }
})

//update a CourseCat
const updateACourseCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        if(req.body.title){
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const updateCourseCat = await CourseCat.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({
            status: true,
            message: "Course Category is Updated!",
            updateCourseCat
        });
    } catch (error) {
        throw new Error(error);
    }
});

// get A CourseCat
const getACourseCat = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    // validateMongodbId(id);
    try {
        const findCourseCat = await CourseCat.find({slug:slug});
        res.status(200).json({
            status: true,
            message: " Course Category Found!",
            findCourseCat
        });

    } catch (error) {
        throw new Error(error);
    }
});

// delete A CourseCat

const deleteACourseCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        const deleteCourseCat = await CourseCat.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Courses Category Deleted Successfully",
            deleteCourseCat
        });

    } catch (error) {
        throw new Error(error);
    }
})


module.exports = { postCourseCategory, getAllCourseCategories, getACourseCat, deleteACourseCat, updateACourseCat };