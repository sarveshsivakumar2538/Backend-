const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const studentModel = require("../models/studentModel");
const bcrypt = require('bcrypt');
const validator = require('validator');
const auth = require('../Middlewarae/Auth');




router.post("/login",auth,async(req, res, next)=> {
  try {
    const {email,password} = req.body;
    
    const user = await studentModel.findOne({email:email})
    const verifypassword = await bcrypt.compare(password, user.password);
    if(user.Role !== "admin"){
      return res.json("unauthorized user");
    }
    console.log(verifypassword);
    
    if(!verifypassword ){
      return res.json("invalid credentials");
    }
    res.json({message:`${user.name} logined successfully`})
  } catch (error) {
    res.json({message:error.message});
  }
})

router.patch("/assigncourse/:id", async(req, res) => {
  try {
    const {Id} = req.params;
    const {courseId} = req.body;
    const student = await studentModel.findById(Id);

    if(!student){
      return res.json("student not found");
    }
    const updatedStudent = await studentModel.findByIdAndUpdate(Id,{$push: {AssignedCourses: courseId}});
    res.json({message:"Successfully assigned course to student", data:updatedStudent});
  } catch (error) {
    res.json({message:"something went wrong",data:error});
  }
});



module.exports = router;