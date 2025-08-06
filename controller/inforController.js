
const mongoose = require('mongoose')

// ! schema import
const studentSchema = require('../model/schemaModel')

// ! create Model.....
const studentModels = mongoose.model('student',studentSchema)


// ! create student information.......
const createStudentInfo = async(req,res)=>{
   try {
    const createStudent = new studentModels({
        name : req.body.name,
        department : req.body.department,
        id : req.body.id,
        email : req.body.email,
        phone : req.body.phone,
        address : req.body.address
      })

      const saveData = await createStudent.save()
      res.status(201).send(saveData)
    }  catch (error) {
    res.status(500).send(error.message)
   }
    
}

// ! return all student informaion...
const returnALlStudent = async(req,res)=>{
    try {
        const returnStudent = await studentModels.find({id : {$gt:15}})
        if(returnStudent){
          res.status(200).send({
            success : true,
            message : `Return all student`,
            data : returnStudent
          })
        }else{
         res.status(404).send({
            success : false,
            message : `student information not get`
         })
        }
    } catch (error) {
     res.status(500).send(error.message)
    }
}

// ! find one information with Id....
const findOneInformation = async (req,res)=>{
    try {
        const id = req.params.id;
        const findData = await studentModels.findOne({_id:id})
        if(findData){
         res.status(200).send({
            success : true,
            message : `Found one student Information`,
            data : findData
         })
        }else{
            res.status(400).send({
                success : false,
                message : `Not Found one student Information`
             })
        }
    } catch (error) {
        res.status(500).send(error.message)
    }
}

//! update one student information...

const updatedInformation = async (req,res)=>{
    try {
       const id = req.params.id;
       const updatedinfo = await studentModels.findByIdAndUpdate(
        {_id : id},
        {
            $set : {
                department : `it's updated Department`,
                phone : 98764
            }
        },
        {new : true}
    
    )
    if(updatedinfo){
        res.status(200).send({
            success : true,
            message : `updated successfuly`,
            data : updatedinfo
        })
    }else{
        res.status(404).send({
            success : false,
            message : `information Not Updated`
        })
    }
    
    
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// ! delete one information.......

const deletedOneInformation = async(req,res)=>{
    try {
        const id = req.params.id
        const deleteInfo = await studentModels.findByIdAndDelete({_id : id});
        if(deleteInfo){
            res.status(200).send({
                success : true,
                message : `one information delete success`,
                data : deleteInfo
            })
        }else{
            res.status(404).send({
                success : false,
                message : `one information is not deleted`
            })
        }
    } catch (error) {
        res.status(500).send(error.message)  
    }
}




module.exports = {
    createStudentInfo,
    returnALlStudent,
    findOneInformation,
    updatedInformation,
    deletedOneInformation
}