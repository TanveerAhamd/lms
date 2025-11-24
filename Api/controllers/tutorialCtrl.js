const  slugify = require("slugify");
const Tutorial = require("../models/tutorialModel");
const asyncHandler = require("express-async-handler");
const validateMongodbId = require("../config/validateMongoDbid");

const postTutorial = asyncHandler(async (req, res) => {
  // console.log(req.body);
  try {
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    if (req.body.tutorialCategory) {
      req.body.tutorialCategory = slugify(
        req.body.tutorialCategory.toLowerCase()
      )
    }

    const postTut = await Tutorial.create(req.body);
    res.status(201).json({
      status : true,
      message: "Tutorial Created Successfully!",
      postTut,
    });
  } catch (error) {
    throw new Error(error);
  }
});

const getATutorial = asyncHandler(async (req, res) => {
  const {slug,type} = req.params; // first create tutorial category and then send slug i.e html
  try {
    const getATutData = await Tutorial.findOne({
      slug : slug,
      tutorialCategorySlug : type, 
    })
    const tutorialTopics = await Tutorial.find({tutorialCategorySlug : type}).
    select("topicName title slug tutorialCategorySlug").sort("createdAt");
    res.status(200).json({
      status : true,
      message: "Data Fetched!",
      getATutData,
      tutorialTopics,
    });
  } catch (error) {
    throw new Error(error);
  }
});

const updateTutorial = asyncHandler(async (req,res)=>{
  const {id} = req.params;
  validateMongodbId(id);

  try {
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    if (req.body.tutorialCategory) {
      req.body.tutorialCategory = slugify(
        req.body.tutorialCategory.toLowerCase()
      )
    }

    const updateTut = await Tutorial.findByIdAndUpdate(id,req.body);
    res.status(201).json({
      status : true,
      message: "Tutorial Updated Successfully!",
      updateTut,
    });

  } catch (error) {

    throw new Error(error);
    
  }
});

  const deleteTutorial = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);

    try {
      const deletedTutorial = await Tutorial.findByIdAndDelete(id);
      res.status(200).json({
        status: true,
        message: "Tutorial Deleted Successfully!",
        deletedTutorial,
      });
    } catch (error) {
      throw new Error(error);
    }
  });

  const allTutorial = asyncHandler( async (req,res)=>{
    try {
      const tuts = await Tutorial.find();
      res.status(200).json({
        status : true,
        message : "All Tutorials Fetched!",
        tuts
      });
    } catch (error) {
      throw new Error(error);
    }
  })

module.exports = {postTutorial, getATutorial, updateTutorial,deleteTutorial,allTutorial };
