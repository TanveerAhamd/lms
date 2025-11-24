const mongoose = require("mongoose");

const validateMongodbId = (id) => {
  const isValidid = mongoose.Types.ObjectId.isValid(id);
  if (!isValidid) throw new Error("This id is not valid or not found.");
};

module.exports = validateMongodbId;