const reviewRouter = require("express").Router();

const { createReview, getAllReviews, deleteAReview, getAReview, updateReviewStatus } = require("../controllers/reviewCtrl");
const {authMiddleware,isAdmin} = require("../middlewares/authMiddleware");


reviewRouter.post("/", authMiddleware, createReview); // user login ho kr review kr skty
reviewRouter.get("/", getAllReviews); // anyone can see all reviews
reviewRouter.get("/:id", authMiddleware, isAdmin, getAReview); // only admin can get a Review
reviewRouter.delete("/:id", authMiddleware, isAdmin, deleteAReview ); // only admin can delete a review
reviewRouter.put("/:id", authMiddleware, isAdmin, updateReviewStatus ); // only admin can update a review

module.exports = reviewRouter;  