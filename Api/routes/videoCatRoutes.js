const {postVideoCategory, getAllVideoCategories, getAVideoCat, deleteAVideoCat, updateAVideoCat } = require("../controllers/videoCatCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const videoCatRouter = require("express").Router();

videoCatRouter.get("/all",getAllVideoCategories); // get all videocat

videoCatRouter.post("/",authMiddleware,isAdmin, postVideoCategory); //create a video category
videoCatRouter.get("/:slug",authMiddleware,isAdmin, getAVideoCat); // get single video cat by slug
videoCatRouter.put("/:id",authMiddleware,isAdmin, updateAVideoCat); // update A videoCat
videoCatRouter.delete("/:id",authMiddleware,isAdmin, deleteAVideoCat); // delete videocat by id


module.exports = videoCatRouter; 