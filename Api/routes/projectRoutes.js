const projectRouter = require("express").Router();
const { postProject, getAProject, updateProject, deleteProject, getAllProject } = require("../controllers/projectCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

projectRouter.get("/all",getAllProject); // get all blogcat

projectRouter.post("/",authMiddleware,isAdmin, postProject ); //create a blog category
projectRouter.get("/:slug",authMiddleware,isAdmin, getAProject); // get single blog cat by slug
projectRouter.put("/:id",authMiddleware,isAdmin, updateProject); // update A blogCat
projectRouter.delete("/:id",authMiddleware,isAdmin, deleteProject); // delete blogcat by id


module.exports = projectRouter;