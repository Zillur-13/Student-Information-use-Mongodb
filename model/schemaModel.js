const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
     name : {
        type : String,
        required : true
     },
     department :{
        type : String,
        required : true
     },
     id :{
        type : Number,
        required : true
     },
     email : {
        type : String,
        required : true
     },
     phone : {
        type : Number,
        required : true
     },
     address : {
        type : String,
        required : true
     },
     createdAt : {
        type : Date,
        default : Date.now
     }
})

module.exports = studentSchema;

// const studentModel = mongoose.model("student", studentSchema);