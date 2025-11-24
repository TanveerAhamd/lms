
const { subscribe, unsubcribe } = require("../controllers/newsLetterCtrl");
const newsLetterRouter = require("express").Router();

newsLetterRouter.post("/",subscribe);
newsLetterRouter.delete("/:id",unsubcribe);

module.exports =  {newsLetterRouter};