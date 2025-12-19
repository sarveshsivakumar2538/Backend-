const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true
 },
 password:
    { type: String,
      required: true,
      minlength: 6
    },
  email:
   { type: String,
     required: true,
     unique: true
     },
  dept: 
  { type: String 

  },
  age: 
  { type: Number 

  },
  Role:{
    type:String,
    enum:['student','admin']
  },
  AssignedCourses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref:"courses"
  }]
},{ timestamps: true });

const studentModel = mongoose.model("students", studentSchema);
module.exports = studentModel;