const mongoose = require('mongoose');

// projectModel.js


const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    links: [{
        name: {
            type: String
        },
        url: {
            type: String,
        }
    }],
    author: {
        type: String,
        default: "Robonest@Ticer"
    },
    price: {
        type: Number,
        default: 0
    },
    priceAfterDiscount: {
        type: Number,
        default: 0
    },
    isPublished: {
        type: Boolean,
        default: false
    },
    techStack: [],
    keywords: [],
}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;