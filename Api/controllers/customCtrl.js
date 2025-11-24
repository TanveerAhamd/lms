
const asyncHandler = require("express-async-handler");
const validateMongodbId = require("../config/validateMongoDbid");
const APIFeatures = require("../utils/apiFeatures");
const { default: slugify } = require("slugify");


/* createOne is used as simple it take model as parameter */
const createOne = (Model) => {
    return asyncHandler(async (req, res) => {
        try {

            //create slug if req.body.title
            if (req.body.title) {
                req.body.slug = slugify(req.body.title.toLowerCase());
            }

            const data = await Model.create(req.body);
            res.status(200).json({
                status: true,
                message: "Created Successfully!",
                data
            })
        } catch (error) {
            throw new Error(error);
        }
    });
};

/* Update one */
const updateOne = (Model) => {
    return asyncHandler(async (req, res) => {
        const { id } = req.params;
        validateMongodbId(id);
        try {

            //create slug if req.body.title
            if (req.body.title) {
                req.body.slug = slugify(req.body.title.toLowerCase());
            }
            const data = await Model.findByIdAndUpdate(id, req.body, { new: true });
            res.status(200).json({
                status: true,
                message: "Updated Successfully!",
                data
            })
        } catch (error) {
            throw new Error(error);
        }
    });
};

/* Delete one */
const deleteOne = (Model) => {
    return asyncHandler(async (req, res) => {
        const { id } = req.params;
        validateMongodbId(id);
        try {
            const data = await Model.findByIdAndDelete(id);
            res.status(200).json({
                status: true,
                message: "Deleted Successfully!",
                data
            })
        } catch (error) {
            throw new Error(error);
        }
    });
};

/* Get one */
const getOne = (Model, populateOptions) => {

    return asyncHandler(async (req, res) => {
        const { id, slug } = req.params;
        if (id) { validateMongodbId(id) };
        try {
            let query;
            if (id) {
                query = await Model.findById(id);
            }
            if (slug) {
                query = await Model.findOne({ slug: slug });
            }
            if (populateOptions) query = query.populate(populateOptions);
            const data = await query;
            if (!data) {
                throw new Error("No Data is founded with this id! @ customUpdate")
            }
            res.status(200).json({
                status: true,
                message: "Fetch Successfully!",
                data
            })
        } catch (error) {
            throw new Error(error);
        }
    });
};

/* Get all */
const getAll = (Model, populateOptions) => {
    return asyncHandler(async (req, res) => {
        try {
            let filter = {};
            const features = new APIFeatures(Model.find(filter), req.query)
                .filter()
                .sort()
                .limitFields()
                .paginate();
                let query1;
            if (populateOptions) {
                query1 = features.query.populate(populateOptions);
            } else {
                query1 = features.query;
            }
            const data = await query1;
            res.status(200).json({
                status: true,
                message: " All Data Fetched Successfully!",
                data
            })
        } catch (error) {
            throw new Error(error);
        }
    });
};


module.exports = { createOne, updateOne, deleteOne, getAll, getOne };