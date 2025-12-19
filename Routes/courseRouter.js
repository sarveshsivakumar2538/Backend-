const express = require('express');
const { route } = require('./studentRoute');
const router = express.Router();
const coursemodel =require("../models/coursemodel");
const app = express();



router.post('/add',async (req, res) => {
    try{
    const {courseId,coursename}=req.body;
    const newcourse = new coursemodel({
    courseId,
    coursename
});
await newcourse.save();
res.status(201).json(newcourse);
    }catch(error){
        res.status(500).json({error:error.message});
    }

});

router.get('/courses', (req, res) => {
    res.json(courses);
});

router.get('/courses/:id', (req, res) => {
    const name = courses.map(courses => courses.name);
    res.send(name);
});
module.exports = router;

router.get("studentcourses/:id", async(req, res) => {
    try {
        const {id} = req.params;
        const data = await studentModle.findById(id).populate("AssignedCourses")
        res.json({message:"student courses",data:data})
    } catch (error) {
        res.json({message:error.message})
        
    }
});