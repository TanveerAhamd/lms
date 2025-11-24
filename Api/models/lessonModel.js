const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 350,
        unique: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        minlength: 200
    },
    video: {
        type: String,
    },
    free_preview: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const Lesson = mongoose.model('Lesson', lessonSchema);

module.exports = Lesson;