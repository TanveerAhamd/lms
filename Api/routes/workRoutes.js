const { postDetail, updateDetail, deleteDetail,getADetail, getAllDetail } = require("../controllers/workCtrl");
const { restrictTo, authMiddleware } = require("../middlewares/authMiddleware");


const workRouter = require("express").Router();

workRouter.post("/",postDetail);
workRouter.put("/:id",authMiddleware,restrictTo("admin"),updateDetail);
workRouter.delete("/:id",authMiddleware,restrictTo("admin"),deleteDetail);
workRouter.get("/:id",authMiddleware,restrictTo("admin"),getADetail);
workRouter.get("/",authMiddleware,restrictTo("admin"),getAllDetail);




module.exports = workRouter;
