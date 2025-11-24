const DocCat = require("../models/docCatModel");
const asyncHandler = require("express-async-handler");
const slugify = require("slugify"); // Ensure you have installed slugify package is used for seofriendly
const validateMongodbId = require("../config/validateMongoDbid");

// create or post DocCat
const postDocCategory = asyncHandler(async (req, res) => {
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const postDocCat = await DocCat.create(req.body);
        res.status(200).json({
            status: true,
            message: "Doc Category created!",
            postDocCat
        })
    } catch (error) {
        throw new Error(error);
    }
});
// get all DocCat

const getAllDocCategories = asyncHandler(async (req, res) => {
    try {
        const alltutcat = await DocCat.find();
        res.status(200).json({
            status: true,
            message: "Docs Category is Fetched!",
            alltutcat
        });

    } catch (error) {
        throw new Error(error);
    }
})

//update a DocCat
const updateADocCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        if(req.body.title){
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const updateDocCat = await DocCat.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({
            status: true,
            message: "Doc Category is Updated!",
            updateDocCat
        });

    } catch (error) {
        throw new Error(error);
    }
});

// get A DocCat
const getADocCat = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    // validateMongodbId(id);
    try {
        const findDocCat = await DocCat.findById({slug : slug});
        res.status(200).json({
            status: true,
            message: " Doc Category Found!",
            findDocCat
        });

    } catch (error) {
        throw new Error(error);
    }
});

// delete A DocCat

const deleteADocCat = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongodbId(id);
    try {
        const deleteDocCat = await DocCat.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Docs Category Deleted Successfully",
            deleteDocCat
        });

    } catch (error) {
        throw new Error(error);
    }
})


module.exports = { postDocCategory, getAllDocCategories, getADocCat, deleteADocCat, updateADocCat };