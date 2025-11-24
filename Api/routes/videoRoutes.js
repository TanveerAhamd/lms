
 const videoRouter = require("express").Router();
 const {postVideo, getAVideo, getAllVideo, updateAVideo, deleteAVideo} = require("../controllers/videoCtrl");
 const {authMiddleware, isAdmin} = require("../middlewares/authMiddleware");
 
videoRouter.post("/",authMiddleware,isAdmin,postVideo);
videoRouter.get("/:slug",getAVideo);
videoRouter.get("/",getAllVideo);
videoRouter.delete("/:id",authMiddleware,isAdmin,deleteAVideo);
videoRouter.put("/:id",authMiddleware,isAdmin,updateAVideo);



 module.exports = videoRouter;
