const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const router = express.Router();
const studentModel = require("../models/studentModel");
const validator = require('validator');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const app = express();
app.use(cookieParser());
const auth = require('../Middlewarae/Auth');





router.post("/signup", async (req, res) => {
  try {
    const {name, password, email, dept, age, Role} = req.body;
    if(!validator.isEmail(email)){  
      return res.json("invalid email");
    }
    if(!validator.isStrongPassword(password)){
      return res.json("password is not strong");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const signupStudent = new studentModel({
      name,
      password: hashedPassword,
      email,
      dept,
      age,
      Role
    })
    await signupStudent.save();
    res.json({message:"student registered successfully",data:signupStudent});
     
  } catch (error) {
    res.send(error.message);
  }
});

function checkname(req, res, next) { 
  if (true) {
    next();
  } else {
    res.status(400).send("name not valid");
  }
}

router.post("/login",auth, async(req, res, next)=> {
  try {
    const {email,password} = req.body;
    
    const user = await studentModel.findOne({email:email})
    const verifypassword = await bcrypt.compare(password, user.password);
    if(user.Role !== 'student'){
      return res.json("unauthorized user");
    }
    console.log(verifypassword);
    
    if(!verifypassword ){
      return res.json("invalid credentials");
    }
    const token = await jwt.sign({id:user._id}, "secretkeysxdcfvgb")
    console.log(token);
    res.cookie("token",token)
    res.json({message:`${user.name} logined successfully`, token:token})
  } catch (error) {
    res.json({message:error.message});
  }
})

router.get('/', (req, res) => {
  res.send("welcome to express js");
});


router.get('/get', (req, res) => {
  console.log("get students");
 res.send("get students"); 
 
});


router.get('/students/', async (req, res) => {
  try {
    const students = await studentModel.find();
    res.json({data:students});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});




router.post('/student',auth, (req, res) => {
  res.send("Post method working");
});


router.post('/add', async (req, res) => {
  try {
    const { name, email, dept, age } = req.body;

    const newStudent = new studentModel({
      name,
      email,
      dept,
      age
    });

    await newStudent.save();
    res.json(newStudent);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/replace/:id",async (req, res) => {
  try {
    const { id } = req.params;
    const {name, email, dept, age} = req.body;
    const updated = await studentModel.findByIdAndUpdate(id,{name, email, dept, age})
      res.json({message:"updated successfully",data:updated})
    
  } catch (error) {
    res.send(error.message);
  }
})


router.put('/replace/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await studentModel.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await studentModel.findByIdAndDelete(id);
    res.json(deleted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
