
const Review = require("../models/reviewModel");
const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const validateMongodbId = require("../config/validateMongoDbid");

//create review
const createReview = asyncHandler(async (req, res) => {

    const { _id } = req.user;
    validateMongodbId(_id);
    try {
        let data = {
            user: _id, comment: req.body.comment, color: req.body.color
        }
        const review = await Review.create(data);

        res.status(201).json({
            status: true,
            message: "Review Added Successfully!",
            review
        });

    } catch (error) {
        throw new Error(error)
    }
});

//get all reviews
const getAllReviews = asyncHandler(async (req, res) => {
    try {
        const reviews = await Review.find().populate("user");
        res.status(200).json({
            status: true,
            reviews
        })

    } catch (error) {
        throw new Error(error)
    }
});

//get A review
const getAReview = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const reviews = await Review.findById(id).populate("user");
        res.status(200).json({
            status: true,
            reviews
        })

    } catch (error) {
        throw new Error(error)
    }

});

//delete A Review
const deleteAReview = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const review = await Review.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Review Deleted Successfully!",
            review
        })
    } catch (error) {
        throw new Error(error)
    }

});

//update A Review
const updateReviewStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const review = await Review.findByIdAndUpdate(id, { isApproved: req.body.isApproved }, { new: true });
    res.status(200).json({
        status: true,
        message: "Review updated Successfully!",
        review
    });
});


module.exports = { createReview, getAllReviews, getAReview, deleteAReview, updateReviewStatus };