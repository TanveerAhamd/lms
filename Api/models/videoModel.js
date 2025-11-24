
const mongoose = require("mongoose");

let videoSchema = new mongoose.Schema({

title : {
    type : String,
    required : true
},
slug: {
    type :String,
    required : true
},
category : {
    type :String,
    required : true
},
thumbnail : {
    type : String,
    default : "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"
},
description : {
    type : String,
    required : true
},
video_url : {
    type:String,
    required :true
},
keywords : {
    type : [],
    required : true
},



},{timestamps:true});

module.exports = mongoose.model("video", videoSchema);