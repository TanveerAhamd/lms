const {postBlogCategory, getAllBlogCategories, getABlogCat, deleteABlogCat, updateABlogCat } = require("../controllers/blogCatCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const blogCatRouter = require("express").Router();

blogCatRouter.get("/all",getAllBlogCategories); // get all blogcat

blogCatRouter.post("/",authMiddleware,isAdmin, postBlogCategory); //create a blog category
blogCatRouter.get("/:slug",authMiddleware,isAdmin, getABlogCat); // get single blog cat by slug
blogCatRouter.put("/:id",authMiddleware,isAdmin, updateABlogCat); // update A blogCat
blogCatRouter.delete("/:id",authMiddleware,isAdmin, deleteABlogCat); // delete blogcat by id


module.exports = blogCatRouter; 