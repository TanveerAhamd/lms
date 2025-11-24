const TutorialCategory = require("../models/tutCategory");
const asyncHandler = require("express-async-handler");
const slugify = require("slugify"); // Ensure you have installed slugify package is used for seofriendly
const validateMongodbId = require("../config/validateMongoDbid");


const postTutorialCategory = asyncHandler(async (req,res ) => {
  try {
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    const postTutCat = await TutorialCategory.create(req.body);
    res.status(200).json({
      status: true,
      message: "Tutorial Category created!",
      postTutCat
    })
  } catch (error) {
    throw new Error(error);
  }
});

const getAllTutCategories = asyncHandler(async (req,res)=>{
  try {
    const alltutcat = await TutorialCategory.find();
    res.status(200).json({
      status : true,
      message : "Tutorials Category is Fetched!",
      alltutcat
    });

  } catch (error) {
    throw new Error(error);
  }
});


const updateATutCat = asyncHandler(async (req,res)=>{
  const {id} = req.params;
  validateMongodbId(id);
  try {
    if(req.body.title){
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    const updateTutCat = await TutorialCategory.findByIdAndUpdate(id,req.body,{new:true});
    res.status(200).json({
      status : true,
      message : "Tutorial Category is Updated!",
      updateTutCat
    });

  } catch (error) {
    throw new Error(error);
  }
});

const getATutCat = asyncHandler(async (req,res)=>{
  const {id} = req.params;
  validateMongodbId(id);
  try {
    const findTutCat = await TutorialCategory.findById(id);
    res.status(200).json({
      status : true,
      message : " Tutorial Category Found!",
      findTutCat
    });

  } catch (error) {
    throw new Error(error);
  }
})

const deleteATutCat = asyncHandler(async (req,res)=>{
  const {id} = req.params;
  validateMongodbId(id);
  try {
    const deleteTutCat = await TutorialCategory.findByIdAndDelete(id);
    res.status(200).json({
      status : true,
      message : "Tutorials Category Deleted Successfully",
      deleteTutCat
    });

  } catch (error) {
    throw new Error(error);
  }
})


module.exports = {postTutorialCategory, getAllTutCategories, getATutCat, deleteATutCat, updateATutCat};