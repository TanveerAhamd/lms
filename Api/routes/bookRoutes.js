const bookRouter = require("express").Router();
const { postSession, getASession, updateSession, deleteSession, getAllSession } = require("../controllers/bookSessionCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

bookRouter.get("/all",getAllSession); // get all blogcat

bookRouter.post("/",authMiddleware,isAdmin, postSession ); //create a blog category
bookRouter.get("/:id",authMiddleware,isAdmin, getASession); // get single blog cat by slug
bookRouter.put("/:id",authMiddleware,isAdmin, updateSession); // update A blogCat
bookRouter.delete("/:id",authMiddleware,isAdmin, deleteSession); // delete blogcat by id


module.exports = bookRouter;