

const Project = require("../models/projectModel");
const { createOne, updateOne, deleteOne, getOne, getAll } = require("./customCtrl");

const postProject = createOne(Project);
const updateProject = updateOne(Project);
const deleteProject = deleteOne(Project);
const getAProject = getOne(Project);
const getAllProject = getAll(Project);

module.exports = { postProject, updateProject, deleteProject, getAProject, getAllProject}
