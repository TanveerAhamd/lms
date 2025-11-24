const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: true,
    minlength: 3,
    maxlength: 350
  },
  slug: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 5000
  },
  price: {
    type: Number,
    default: 0 
  },
  image: {
    type: String,
    default: "https://www.contentviewspro.com/wp-content/uploads/2017/07/default_image.png",
  },
  category: {
    type: String,
    required: true
  },
  published: {
    type: Boolean,
    default: false
  },
  paid: {
    type: Boolean,
    default: true
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  lessons: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
    }
  ],
  totalHours: {
    type: String,
    default: 0
  },
  enrolls: {
    type: String,
    default: 0
  },
  ratings: [
    {
      stars: Number, // Corrected from starts to stars
      comment: String,
      postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
    },
  ],
  totalRatings: {
    type: Number,
    default: 0
  },
}, { timestamps: true });

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
