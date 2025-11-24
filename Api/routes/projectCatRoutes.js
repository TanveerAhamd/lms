const projectCatRouter = require("express").Router();
const { postProjCategory, getAProjCategory, updateProjCategory, deleteProjCategory, getAllProjCategory } = require("../controllers/projectCatCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

projectCatRouter.get("/all",getAllProjCategory); // get all blogcat

projectCatRouter.post("/",authMiddleware,isAdmin, postProjCategory ); //create a blog category
projectCatRouter.get("/:slug",authMiddleware,isAdmin, getAProjCategory); // get single blog cat by slug
projectCatRouter.put("/:id",authMiddleware,isAdmin, updateProjCategory); // update A blogCat
projectCatRouter.delete("/:id",authMiddleware,isAdmin, deleteProjCategory); // delete blogcat by id


module.exports = projectCatRouter;