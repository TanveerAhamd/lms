const mongoose = require('mongoose');

const workWithUsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    mobile: {
        type: String,
        required: true
    },
    profession: {
        type: String,
        required: true
    },
    currentjob: {
        type: String,
        required: true
    },
    resume: {
        type: String,
        required: true
    },
},{timestamps:true});

const WorkWithUs = mongoose.model('work', workWithUsSchema);

module.exports = WorkWithUs;