
const docRouter = require("express").Router();
const {postDoc,getADoc,getAllDoc,deleteADoc,updateADoc} = require("../controllers/docCtrl");
const {authMiddleware, isAdmin} = require("../middlewares/authMiddleware");

docRouter.post("/",authMiddleware,isAdmin,postDoc);
docRouter.get("/:slug",getADoc); // fetch a single document on base of slugify
docRouter.get("/",getAllDoc);
docRouter.delete("/:id",authMiddleware,isAdmin,deleteADoc);
docRouter.put("/:id",authMiddleware,isAdmin,updateADoc);



module.exports = docRouter;
