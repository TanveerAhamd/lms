
const asyncHandler = require("express-async-handler");
const NewsLetter = require("../models/newsLetterModel");
const validateMongoDbid = require("../config/validateMongoDbid");


const subscribe = asyncHandler(async (req,res)=>{
    try {
        const newEmail = await NewsLetter.create(req.body);
        res.status(200).json({
        status : true,
        message : "Subsribed to NewsLetter!",
        newEmail
        });
    } catch (error) {
        throw new Error(error);
    }
    }
);
const unsubcribe = asyncHandler(async (req,res)=>{
    const {id} = req.params;
    try {
        const deleteEmail = await NewsLetter.findByIdAndDelete(id);
        res.status(200).json({
        status : true,
        message : "UN-Subscribed to NewsLetter!",
        deleteEmail
        });
    } catch (error) {
        throw new Error(error);
    }
    } 
);

module.exports  = {subscribe, unsubcribe};