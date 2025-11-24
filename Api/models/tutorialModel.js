const mongoose = require("mongoose");
const tutCategory = require("./tutCategory");

const tutorialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      require: true,
      unique: true,
    },
    slug: {
      required: true,
      type: String,
      unique: true,
      index: true,
    },
    tutorialCategory: {
      // type: mongoose.Schema.Types.ObjectId,
      type: String,
      // ref: tutCategory,
      required: true,
    },
    tutorialCategorySlug: {
      type: String,
      required: true,
    },
    topicName: {
      type: String,
      required: true,
      unique: true,
    },
    content: {
      required: true,
      type: String,
    },
    keyWords: {
      type: [],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("tutorial", tutorialSchema);
