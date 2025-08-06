
const express = require("express");
const router = express.Router();

const {
    createStudentInfo,
    returnALlStudent,
    findOneInformation,
    updatedInformation,
    deletedOneInformation,

    } = require('../controller/inforController')


router.post("/student", createStudentInfo);
router.get("/student", returnALlStudent);
router.get("/student/:id", findOneInformation);
router.put("/student/:id", updatedInformation);
router.delete("/student/:id", deletedOneInformation);




module.exports = router;