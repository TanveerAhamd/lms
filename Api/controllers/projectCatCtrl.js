
const ProjectCategory = require("../models/projectCatModel");
const { createOne, updateOne, deleteOne, getOne, getAll } = require("./customCtrl");

const postProjCategory = createOne(ProjectCategory);
const updateProjCategory = updateOne(ProjectCategory);
const deleteProjCategory = deleteOne(ProjectCategory);
const getAProjCategory = getOne(ProjectCategory);
const getAllProjCategory = getAll(ProjectCategory);

module.exports = { postProjCategory, updateProjCategory, deleteProjCategory, getAProjCategory, getAllProjCategory}
