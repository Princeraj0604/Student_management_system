const mongoose = require('mongoose');
const {Schema} = mongoose;


const userSchema = new Schema({
    name: {
        type:String,
        required: true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim: true,
        lowercase: true,
        immutable: true,
    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
    rollNumber: {
        type: String,
        required:true,
        unique:true,

    },
    gender: {
        type: String,
        required: true
    },
    dob:{
        type: Date,
        required: true
    },
    address:{
        type:String,
        required: true
    },
    course: {
        type: String,
        required:true
    }
},{
    timestamps:true
});

const User = mongoose.model("user", userSchema);

module.exports = User;