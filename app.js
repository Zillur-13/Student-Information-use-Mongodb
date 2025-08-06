
const express = require("express");
const app = express();
const mongoose = require("mongoose");


app.use(express.json());
app.use(express.urlencoded({extended : true}))


const routes = require("./routes/routes");
app.use(routes)

//! connect to mongodb

const mongodbConnected = async ()=>{
   try {
    await mongoose.connect("mongodb://127.0.0.1:27017/studentInfo")
    console.log("Connected to MongoDB");
   } catch (error) {
    console.log('mongodb connection error');
   }
}

module.exports = {app, mongodbConnected};
