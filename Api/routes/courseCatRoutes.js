const {postCourseCategory, getAllCourseCategories, getACourseCat, deleteACourseCat, updateACourseCat } = require("../controllers/courseCatCtrl");
const { authMiddleware, isAdmin , isBoth } = require("../middlewares/authMiddleware");

const courseCatRouter = require("express").Router();

courseCatRouter.post("/",authMiddleware,isBoth, postCourseCategory); //create a course category
courseCatRouter.get("/all",getAllCourseCategories); // get all coursecat
courseCatRouter.get("/:slug",authMiddleware,isBoth, getACourseCat); // get single course cat by slug
courseCatRouter.put("/:id",authMiddleware,isBoth, updateACourseCat); // update A courseCat
courseCatRouter.delete("/:id",authMiddleware,isBoth, deleteACourseCat); // delete coursecat by id


module.exports = courseCatRouter; 