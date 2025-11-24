
const Question = require("../../models/qna/quesModel");
const Answer = require("../../models/qna/ansModel")
const Qna = require("../../models/qna/qnaModel");
const Qnacomment = require("../../models/qna/qnacomment")
const Qnatag = require("../../models/qna/tagModel");
const asyncHandler = require("express-async-handler");
const validateMongodbId = require("../../config/validateMongoDbid");
const { default: slugify } = require("slugify");
const { getOne, getAll, updateOne } = require("../customCtrl");


/* create post of qna */
const createPost = asyncHandler(async (req, res) => {
    const { id } = req.user;
    validateMongodbId(id);
    // first step is to create qna by userid 
    // then question using question model
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        if (req.body.tags) {
            req.body.tags.forEach(async (element) => {
                const updateTagCount = await Qnatag.findByIdAndUpdate(
                    element,
                    { $inc: { totalques: +1 } },
                    { new: true }
                )
                // console.log(updateTagCount)
            });
        }
        const newQues = await Question.create(req.body);
        const qna = await Qna.create({
            user: id,
            question: newQues?._id,
            slug: req.body.slug,
        })
        res.status(200).json({
            message: "Question posted successfully",
            qna
        })
    } catch (error) {
        throw new Error(error);
    }
});

/* crate answer */
const createAnswer = asyncHandler(async (req, res) => {
    const { id } = req.user;
    const { postId } = req.params;
    validateMongodbId(id);
    try {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title.toLowerCase());
        }
        const data = {
            user: id,
            ...req.body
        }
        const answer = await Answer.create(data);
        const post = await Qna.findByIdAndUpdate(postId, {
            answer: answer?._id,
        }, { new: true });
        res.status(200).json({
            message: "Answer posted successfully",
            post
        })
    } catch (error) {
        throw new Error(error);
    }
});

/* update a question by id */
const updateQuestion = updateOne(Question);

/* update an answer by id */
const updateAnswer = updateOne(Answer);

/* get post of qna */
const getQuestion = getOne(Qna, "question answer");

/* getAll post */
const getAllQuestion = getAll(Qna, "question answer");

/* Delete All question  */
const deleteAQuestion = asyncHandler(async (req, res) => {
    const { postId, quesId, ansId } = req.params;

    validateMongodbId(postId);
    validateMongodbId(quesId);

    if (ansId && ansId !== "null") validateMongodbId(ansId);

    try {
        const deletePost = await Qna.findByIdAndDelete(postId);
        const deleteQues = await Question.findByIdAndDelete(quesId);

        if (ansId && ansId !== "null") {
            await Answer.findByIdAndDelete(ansId);
        }

        res.status(200).json({
            status: true,
            message: "Deleted",
            deletePost,
            deleteQues
        });
    } catch (error) {
        throw new Error(error);
    }
});



/* ======================== QNA comment Controller ======================== */
/* create a comment */
const createComment = asyncHandler(async (req,res) => {
    const { quesId } = req.params;
    const { id } = req.user;
    validateMongodbId(id);
    validateMongodbId(quesId);
    try {
        const createComment = await Qnacomment.create({
            user: id,
            comment: req.body.comment,
        });

        // find question and update it by id
        const findQuestion = await Question.findByIdAndUpdate(
            quesId,
            { $push: { comments: createComment._id } },
            { new: true }
        );
        res.status(200).json({
            status: true,
            message: "Comment created successfully",
            createComment
        });
    } catch (error) {
        throw new Error(error);
    }
});

/* delete a comment */
const deleteComment = asyncHandler(async (req,res) => {
    const { quesId,commentId } = req.params;
    const { id } = req.user;
    validateMongodbId(id);
    validateMongodbId(quesId);
    try {
        const deleteComment = await Qnacomment.findByIdAndDelete(commentId);

        // find question and update it by id
        const findQuestion = await Question.findByIdAndUpdate(
            quesId,
            { $pull : { comments: commentId } },
            { new: true }
        );
        res.status(200).json({
            status: true,
            message: "Comment deleted successfully",
            deleteComment
        });
    } catch (error) {
        throw new Error(error);
    }
});




module.exports = { createPost, getQuestion, getAllQuestion, deleteAQuestion, updateQuestion, createAnswer, updateAnswer,createComment,deleteComment };
