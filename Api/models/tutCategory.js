const mongoose = require("mongoose");

let tutCategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    slug: {
      type: String,
      require: true,
      unique: true,
      index: true,
    },
    image: {
      type: String,
      default:
        "https://www.contentviewspro.com/wp-content/uploads/2017/07/default_image.png",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TutorialCategory",tutCategorySchema);