
const Course = require("../models/courseModel");
const asyncHandler = require("express-async-handler");
const slugify = require("slugify"); // Ensure you have installed slugify package is used for seofriendly
const validateMongoDbId = require("../config/validateMongoDbid");
const User = require("../models/userModel");

// create course 
const createCourse = asyncHandler(async (req, res) => {
    const { _id } = req.user;
    validateMongoDbId(_id);
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        if (_id) {
            req.body.instructor = _id;
        }
        // console.log(req.body);
        const course = await Course.create(req.body);
        res.status(200).json({
            status: true,
            message: "Course Created Successfully!",
            course
        })
    } catch (error) {
        throw new Error(error)
    }
});

//get A course 
const getACourse = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    try {
        const course = await Course.findOne({ slug: slug });
        res.status(200).json({
            status: true,
            message: "Courses fetched  Successfully!",
            course
        })
    } catch (error) {
        throw new Error(error)
    }
});

//get A course 
const getParticularInstructorCourses = asyncHandler(async (req, res) => {
    const { _id } = req.user;
    // console.log(_id)
    validateMongoDbId(_id);
    try {
        const course = await Course.find({ instructor: _id });
        res.status(200).json({
            status: true,
            message: "Courses fetched  Successfully!",
            course
        })
    } catch (error) {
        throw new Error(error)
    }
});

//get all courses
const getAllCourses = asyncHandler(async (req, res) => {
    try {
        const course = await Course.find();
        res.status(200).json({
            status: true,
            message: "All Courses fetched  Successfully!",
            course
        })
    } catch (error) {
        throw new Error(error)
    }
});


//update course 
const updateCourse = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongoDbId(id);
    try {
        const course = await Course.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({
            status: true,
            message: "Course Updated Successfully!",
            course
        })
    } catch (error) {
        throw new Error(error)
    }
});

//delete course 
const deleteCourse = asyncHandler(async (req, res) => {
    const { id } = req.params;
    validateMongoDbId(id);
    try {
        const course = await Course.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Course deleted Successfully!",
            course
        })
    } catch (error) {
        throw new Error(error)
    }
});


/*  ======================= Check Enrollment =========== */
const checkEnrollment = asyncHandler(async (req, res) => {
    const { courseId } = req.params;
    const { id } = req.user;
    try {
        const user = await User.findById(id);
        let ids = [];
        for (let index = 0; index < user.courses.length; index++) {
            if (user.courses.length > 0) {
                ids.push(user.courses[index].toString());
            }
        }
        res.status(200).json({
            status: ids.includes(courseId),
            course: await Course.findById(courseId).exec(),
        })
    } catch (error) {
        throw new Error(error);
    }
});


/*  ======================= Check Free Enrollment and add it into user cart =========== */
const freeEnrollment = asyncHandler(async (req, res) => {
    try {
        const course = await Course.findById(req.params.courseId);
        if (course.paid) {
            res.json({
                message : "Buy me a cofee, to view the Course!"
            })
            return;
        }
        const addCourseToUser = await User.findByIdAndUpdate(
            req.user.id,
            { $push: { courses: course?._id } },
            { new: true }
        );
        res.status(200).json({
            status: true,
            message: "Course added Successfully!",
            course: addCourseToUser,
        })
    } catch (error) {
        throw new Error(error);
    }
});

module.exports = {
    createCourse,
    getACourse,
    getAllCourses,
    updateCourse,
    deleteCourse,
    getParticularInstructorCourses,
    checkEnrollment,
    freeEnrollment
};