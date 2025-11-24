

const Contact = require("../models/contactModel");
const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const validateMongodbId = require("../config/validateMongoDbid");

//create contact
const createContact = asyncHandler(async (req, res) => {
    try {
        const contact = await Contact.create(req.body);
        res.status(201).json({
            status: true,
            message: "Contact Form Submitted Successfully!",
            contact
        });
    } catch (error) {
        throw new Error(error)
    }
});

//get all contacts
const getAllContacts = asyncHandler(async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json({
            status: true,
            message : "Enquiry Fetched Successfully!",
            contacts
        })
    } catch (error) {
        throw new Error(error)
    }
});

//get A contact
const getAContact = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const contacts = await Contact.findById(id);
        res.status(200).json({
            status: true,
            message : "Enquiry Fetched Successfully!",
            contacts
        })
    } catch (error) {
        throw new Error(error)
    }
});

//delete A contact
const deleteAContact = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Enquiry Deleted Successfully!",
            contact
        })
    } catch (error) {
        throw new Error(error)
    }
});

//update A contact
const updateContactStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const contact = await Contact.findByIdAndUpdate(
        id, 
        { status: req.body.status }, 
        { new: true });
    res.status(200).json({
        status: true,
        message: "Enquiry Updated Successfully!",
        contact
    });
});


module.exports = {
    createContact, 
    getAllContacts, 
    getAContact, 
    deleteAContact, 
    updateContactStatus 
};