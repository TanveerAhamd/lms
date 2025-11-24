const mongoose = require('mongoose');

const projectCategorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true
    }
},{timestamps : true});

const ProjectCategory = mongoose.model('ProjectCategory', projectCategorySchema);

module.exports = ProjectCategory;