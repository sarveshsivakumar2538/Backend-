const mongoose = require('mongoose');
const express = require('express');
const app = express();

async function connectDB() {

await mongoose.connect("mongodb+srv://Backend:Backend1212@cluster0.skczrod.mongodb.net/student").then(()=>{ 
   

    console.log("Database connected");
}).catch((err)=>{
    console.log("database not connected"+ err); 
})
}

module.exports = connectDB;