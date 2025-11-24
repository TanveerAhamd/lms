const {postDocCategory, getAllDocCategories, getADocCat, deleteADocCat, updateADocCat } = require("../controllers/docCatCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const docCatRouter = require("express").Router();



docCatRouter.post("/",authMiddleware,isAdmin, postDocCategory);
docCatRouter.get("/all",getAllDocCategories);
docCatRouter.get("/:id",authMiddleware,isAdmin, getADocCat);
docCatRouter.put("/:id",authMiddleware,isAdmin, updateADocCat);
docCatRouter.delete("/:id",authMiddleware,isAdmin, deleteADocCat);


module.exports = docCatRouter; 