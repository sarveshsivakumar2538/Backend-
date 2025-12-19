const express =require('express');
const mongoose = require('mongoose');
const router = express.Router();

const courseschema = new mongoose.Schema({
    courseid:{
        type:String,
        require:true
    },
    coursename:{
        type:String,
        required:true
    }
},{
    timesatamps:true
})

const coursemodel = mongoose.model("courses",courseschema);

module.exports = coursemodel;