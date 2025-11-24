const mongoose = require("mongoose");

let docSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        slug: {
            type: String,
            required: true
        },
        category: {
            type: String,
            required: true
        },
        type: {
            type: String,
            required: true
        },
        author: {
            type: String,
            default: "Robonest"
        },
        content: {
            type: String,
            required: true
        },
        keyword: {
            type: [],
            required: true
        },
        doc_image: {
            type: String,
            default: "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"
        }

    }, { timestamps: true });

module.exports = mongoose.model("Doc", docSchema);