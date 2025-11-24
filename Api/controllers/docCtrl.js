
const validateMongodbId = require("../config/validateMongoDbid");
const Doc = require("../models/documentationModel");
const asyncHandler = require("express-async-handler");
const  slugify = require("slugify");


//create or post Doc
const postDoc = asyncHandler(async (req, res) => {

    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const doc = await Doc.create(req.body);
        res.status(200).json({
            status : true,
            message : "Documentation Posted Successfully!",
            doc
        })
    } catch (error) {
        throw new Error(error);
    }

});

// get A Doc
const getADoc = asyncHandler(async (req, res) => {
    const {slug } = req.params;
    try {
        const doc = await Doc.findOne({slug : slug});
        res.status(200).json({
            status : true,
            message : "Documentation Fetched Successfully!",
            doc
        })
    } catch (error) {
        throw new Error(error);
    }
});

// get All Doc
const getAllDoc = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    try {
        const doc = await Doc.find();
        res.status(200).json({
            status : true,
            message : "Documentation Fetched Successfully!",
            doc
        })
    } catch (error) {
        throw new Error(error);
    }
});

// delete A Doc
const deleteADoc = asyncHandler(async (req, res) => {
    const { id } = req.params;
    try {
        const doc = await Doc.findByIdAndDelete(id);
        res.status(200).json({
            status : true,
            message : "Documentation Deleted Successfully!",
            doc
        })
    } catch (error) {
        throw new Error(error);
    }
});

// update A video
const updateADoc = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const doc = await Doc.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json({
            status : true,
            message : "Documentation Updated Successfully!",
            doc
        })
    } catch (error) {
        throw new Error(error);
    }
});

module.exports = {postDoc,getADoc,getAllDoc,deleteADoc,updateADoc};
