
const mongoose = require("mongoose");

let answerSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    description: {
        type: String,
        required: true,
    },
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

module.exports = mongoose.model("Answer", answerSchema);

