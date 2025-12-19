const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const studentModel = require('../models/studentModel');



const auth = async (req, res, next)  => {
  try {
    const {token} = req.cookies;
    console.log(token);
    if(!token){
      return res.json("no token found");
    }
    const decode = await jwt.verify(token, "secretkeysxdcfvgb");
    console.log(decode);
    const student = await studentModel.findById(decode.id);
    if(!student){
      return res.json("student not found");
    }
    req.user = student;
    next();
  }
  catch (error) {
    res.json({message:error.message});
  }
};
module.exports = auth;