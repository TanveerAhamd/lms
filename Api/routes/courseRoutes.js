const courseRouter = require("express").Router();
const {createCourse, getAllCourses,deleteCourse, getParticularInstructorCourses,updateCourse, getACourse, checkEnrollment, freeEnrollment} = require("../controllers/courseCtrl");
const { createLesson, deleteLesson, getALesson, getAllCourseLesson,updateALesson } = require("../controllers/lessonCtrl");
const {authMiddleware,isBoth, restrictTo} = require("../middlewares/authMiddleware");

// courseRouter.post("/",authMiddleware,restrictTo,isBoth,createCourse);
courseRouter.post("/",authMiddleware,restrictTo("instructor"),createCourse);
courseRouter.get("/all",authMiddleware,isBoth,getAllCourses);
courseRouter.get("/:slug",getACourse);
courseRouter.delete("/:id",authMiddleware,isBoth,deleteCourse); 
courseRouter.put("/:id",authMiddleware,isBoth,updateCourse);
courseRouter.get("/instructor/all-courses",authMiddleware,isBoth,getParticularInstructorCourses);

/* ================== Lessons Routes ===================== */
courseRouter.post("/lesson/:courseId",authMiddleware,isBoth,createLesson);
courseRouter.delete("/lesson/:courseId/:lessonId",authMiddleware,isBoth,deleteLesson);
courseRouter.get("/lesson/:lessonId",authMiddleware,isBoth,getALesson);
courseRouter.get("/lesson/all/:courseId",authMiddleware,isBoth,getAllCourseLesson);
courseRouter.put("/updateLesson/:lessonId",authMiddleware,isBoth,updateALesson);

/* ================== Course Enrollment =================== */
courseRouter.post("/check-enrollment/:courseId",authMiddleware,checkEnrollment);
courseRouter.post("/free-enrollment/:courseId",authMiddleware,freeEnrollment);


module.exports = courseRouter;