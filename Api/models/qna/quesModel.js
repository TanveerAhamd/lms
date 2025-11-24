
const mongoose = require("mongoose");

let questionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    tags: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tag",
        },
    ],
    comments: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Comment",
        },
    ],
    voteCount: {
        type: Number,
        default: 0,
    },
    upVote: [
        {
            name: String,
            createdAt: String,
        },
    ],
    downVote: [
        {
            name: String,
            createdAt: String,
        },
    ],
}, { timestamps: true });

module.exports = mongoose.model("Question", questionSchema);

