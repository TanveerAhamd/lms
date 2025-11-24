const Work = require("../models/workWithUsModel");
const { createOne ,updateOne ,deleteOne, getOne, getAll, } = require("./customCtrl");

const postDetail = createOne(Work); // here we create custom ctrl i.e createOne and pass model 
const updateDetail = updateOne(Work);
const deleteDetail = deleteOne(Work);
const getADetail = getOne(Work);
const getAllDetail = getAll(Work);
 
module.exports = {postDetail,updateDetail, deleteDetail, getADetail, getAllDetail }