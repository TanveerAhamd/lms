
const qnaRouter = require("express").Router();
const { createPost, getQuestion, getAllQuestion, deleteAQuestion, updateQuestion, updateAnswer, createAnswer, createComment, deleteComment } = require("../controllers/qna/qnaCtrl");
const { postTag, updateTag, deleteTag, getAllTag, getTag } = require("../controllers/qna/qnaTagCtrl");
const {authMiddleware,restrictTo} =require("../middlewares/authMiddleware");

/* ====================== QNA Model routes ==================== */
qnaRouter.post("/post",authMiddleware,createPost);
qnaRouter.get("/post/:slug", getQuestion);
qnaRouter.get("/post", getAllQuestion);
qnaRouter.delete("/post/:postId/:quesId/:ansId", authMiddleware, deleteAQuestion);
qnaRouter.put("/post/:id", authMiddleware, updateQuestion);
qnaRouter.post("/post/answer/:postId", authMiddleware, createAnswer);
qnaRouter.put("/post/answer/:id", authMiddleware, updateAnswer);

/* ====================== QNA TAG Routes ====================== */
qnaRouter.post("/tag",authMiddleware, restrictTo("admin"), postTag);
qnaRouter.put("/tag/:id",authMiddleware,restrictTo("admin","user"),updateTag);
qnaRouter.delete("/tag/:id", authMiddleware,restrictTo("admin"), deleteTag);
qnaRouter.get("/tag",getAllTag);
qnaRouter.get("/tag/:slug",getTag);

/* ====================== QNA question comments =================== */
qnaRouter.post("/post/comment/:quesId", authMiddleware,createComment);
qnaRouter.delete("/post/comment/delete/:quesId/:commentId", authMiddleware,deleteComment);


module.exports = qnaRouter; 