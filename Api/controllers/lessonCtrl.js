const Lesson = require("../models/lessonModel");
const Course = require("../models/courseModel");
const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const validateMongoDbId = require("../config/validateMongoDbid");

// Create lesson of a course id
const createLesson = asyncHandler(async (req, res) => {
    const { courseId } = req.params;
    validateMongoDbId(courseId);
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }

        const findCourse = await Course.findById(courseId);
        if (findCourse) {
            const lesson = await Lesson.create(req.body);
            await Course.findByIdAndUpdate(courseId, {
                $push: { lessons: lesson._id }
            }, { new: true });

            res.status(200).json({
                status: true,
                message: "Lesson Added to Course Successfully!",
                lesson
            });
        } else {
            res.status(404).json({
                status: false,
                message: "No Course exists with this ID"
            });
        }
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
});

// Get a single lesson by lesson id
const getALesson = asyncHandler(async (req, res) => {
    const { lessonId } = req.params;
    validateMongoDbId(lessonId);

    try {
        const lesson = await Lesson.findById(lessonId);
        if (lesson) {
            res.status(200).json({
                status: true,
                message: "Lesson fetched successfully",
                lesson
            });
        } else {
            res.status(404).json({
                status: false,
                message: "No Lesson exists with this ID"
            });
        }
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
});

// Get all  lessons of a course using courseid
const getAllCourseLesson = asyncHandler(async (req, res) => {
    const { courseId } = req.params;
    validateMongoDbId(courseId);
    try {
        const lessons = await Course.find().where({_id : courseId}).select("lessons")
        res.status(200).json({
            status: true,
            message: "Lessons fetched successfully",
            lessons
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
});

// Update a lesson
const updateALesson = asyncHandler(async (req, res) => {
    const { lessonId } = req.params;
    validateMongoDbId(lessonId);

    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }

        const updatedLesson = await Lesson.findByIdAndUpdate(
            lessonId,
            req.body,
            { new: true }
        );

        if (updatedLesson) {
            res.status(200).json({
                status: true,
                message: "Lesson updated successfully",
                updatedLesson
            });
        } else {
            res.status(404).json({
                status: false,
                message: "No Lesson exists with this ID"
            });
        }
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
});

// Delete a lesson
const deleteLesson = asyncHandler(async (req, res) => {
    const { courseId, lessonId } = req.params;
    validateMongoDbId(courseId);
    validateMongoDbId(lessonId);

    try {
        const findCourse = await Course.findById(courseId);
        if (!findCourse) {
            return res.status(404).json({
                status: false,
                message: "No Course exists with this ID"
            });
        }

        const findLesson = await Lesson.findById(lessonId);
        if (!findLesson) {
            return res.status(404).json({
                status: false,
                message: "No Lesson exists with this ID"
            });
        }

        await Course.findByIdAndUpdate(courseId, {
            $pull: { lessons: lessonId }
        }, { new: true });

        await Lesson.findByIdAndDelete(lessonId);

        res.status(200).json({
            status: true,
            message: "Lesson Deleted Successfully!",
            findCourse,
            findLesson
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
});

module.exports = {
    createLesson,
    getAllCourseLesson,
    getALesson,
    updateALesson,
    deleteLesson
};
