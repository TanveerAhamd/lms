
const blogRouter = require("express").Router();
const {postBlog, getABlog, getAllBlog, updateABlog, deleteABlog} = require("../controllers/blogCtrl");
const {authMiddleware, isAdmin} = require("../middlewares/authMiddleware");

blogRouter.post("/",authMiddleware,isAdmin,postBlog);
blogRouter.get("/:slug",getABlog);
blogRouter.get("/",getAllBlog);
blogRouter.delete("/:id",deleteABlog);
blogRouter.put("/:id",authMiddleware,isAdmin,updateABlog);



module.exports = blogRouter;
 