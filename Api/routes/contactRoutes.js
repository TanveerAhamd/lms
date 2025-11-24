
const contactRouter = require("express").Router();

const { createContact, getAllContacts, getAContact, deleteAContact, updateContactStatus } = require("../controllers/contactCtrl");
const {authMiddleware,isAdmin, restrictTo} = require("../middlewares/authMiddleware");


contactRouter.post("/", authMiddleware, createContact); // user login ho kr contact kr skty
contactRouter.get("/", getAllContacts); // anyone can see all contacts
contactRouter.get("/:id", authMiddleware, isAdmin, getAContact); // only admin can get a contact
contactRouter.delete("/:id", authMiddleware, isAdmin, deleteAContact ); // only admin can delete a contact
contactRouter.put("/:id", authMiddleware, isAdmin, updateContactStatus ); // only admin can update a contact


module.exports = contactRouter;  