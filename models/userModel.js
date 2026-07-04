const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    fname:{
        type:String,
        minLenght:3,
        required:true
    },
    email:{
        type:String,
        unique:true,
        trim:true,
        lowercase:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/],
        required:true
    },
    pass:{
        type:String,
        minLenght:3,
        required:true
    }
},{timestamps:true})

const userModel = mongoose.model("users",userSchema)

module.exports=userModel;