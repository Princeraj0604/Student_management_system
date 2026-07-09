const Student = require("../models/user");

const addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).send("Student Added Successfully")
        
    } 
    catch(err){
        console.log(err);
        res.status(500).send("Error: " + err.message);
    }
};


const getAllStudents = async (req,res) =>{
    try{
        const students = await Student.find();
        res.status(200).send(students);

    }
    catch(err){
        res.status(500).send("Error: "+err.message);
    }
};


const getStudentById = async (req,res) =>{
    try{
        const student = await Student.findById(req.params.id);

        if(!student)
            throw new Error("Student not found")

        res.status(200).send(student);
    }
    catch(err){
        res.send("Error: "+err.message);
    }
};


const updateStudent = async (req,res) =>{
    try{
        const student = await Student.findByIdAndUpdate(req.params.id,
            req.body,{new:true,runValidators:true});

        if(!student)
            throw new Error("Student not found")

        res.status(200).send(student);
    }
    catch(err){
        res.status(500).send("Error: "+ err.message);
    }
}

const deleteStudent = async (req,res) =>{
    try{
        const student = await Student.findByIdAndDelete(req.params.id);

        if(!student)
            throw new Error("Student not found");

        res.status(200).send("Student Deleted Successfully");

    }
    catch(err){
        res.status(500).send("Error: "+err.message);
    }
}



module.exports = {
    addStudent, getAllStudents, 
    getStudentById, updateStudent, 
    deleteStudent
};