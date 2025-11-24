
const mongoose = require("mongoose");

let qnaSchema = new mongoose.Schema({
    title: {
        type:String,
        required: true,
    },
    slug: {
        type:String,
        required: true,
    }, 
    desc: {
        type:String,
        required: true,
    },
    totalques: {
        type: Number,
        default: 0,
    },
}, { timestamps: true });

module.exports = mongoose.model("Qnatag", qnaSchema);

