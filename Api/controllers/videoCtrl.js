
const validateMongodbId = require("../config/validateMongoDbid");
const Video = require("../models/videoModel");
const asyncHandler = require("express-async-handler");
const  slugify = require("slugify");


//create or post video
const postVideo = asyncHandler(async (req, res) => {

    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const video = await Video.create(req.body);
        res.status(200).json({
            status : true,
            message : "Video Posted Successfully!",
            video
        })
    } catch (error) {
        throw new Error(error);
    }

});

// get A video
const getAVideo = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    try {
        const video = await Video.findOne({slug:slug});
        res.status(200).json({
            status : true,
            message : "Video Fetched Successfully!",
            video
        })
    } catch (error) {
        throw new Error(error);
    }
});

// get All videos
const getAllVideo = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    try {
        const video = await Video.find();
        res.status(200).json({
            status : true,
            message : "Video Fetched Successfully!",
            video
        })
    } catch (error) {
        throw new Error(error);
    }
});

// delete A video
const deleteAVideo = asyncHandler(async (req, res) => {
    const { id } = req.params;
    try {
        const video = await Video.findByIdAndDelete(id);
        res.status(200).json({
            status : true,
            message : "Video Deleted Successfully!",
            video
        })
    } catch (error) {
        throw new Error(error);
    }
});

// update A video
const updateAVideo = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const video = await Video.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json({
            status : true,
            message : "Video Updated Successfully!",
            video
        })
    } catch (error) {
        throw new Error(error);
    }
});

module.exports = {postVideo,getAVideo,getAllVideo,deleteAVideo,updateAVideo};
