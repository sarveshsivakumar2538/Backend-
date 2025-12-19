const express = require('express');
const mongoose = require('mongoose');
const cookiesParser = require('cookie-parser');
const connectDB = require("./connection/connect");
const cors = require('cors');
const app = express();
app.use(cors());
require('./connection/connect');
const course =require('./Routes/courseRouter');


app.use(cookiesParser());
app.use(express.json());
const adminlogin = require('./Routes/adminlogin');
const studentRoute = require('./Routes/studentRoute');
app.use('/admin', adminlogin);
app.use('/student', studentRoute);
app.use('/course', course);
app.get('/', (req, res) => {
    res.send("API is working");
});


connectDB().then(() => {
    app.listen(5555,() => {
        console.log("server is running on http://localhost:5555");
    });
})


