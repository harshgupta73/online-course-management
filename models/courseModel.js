const mongoose = require('mongoose');

const courseSchema = mongoose.Schema({
    cname:{
        type:String,
        enum:["MERN","Spring Boot","Laravel"],
        required:true,
    },
    trainer:{
        type:String,
        enum:["Harsh","Sara","Omkar"],
        required:true
    },
    duration:{
        type:String,
        required:true
    },
    fees:{
        type:Number,
        required:true
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"

    }
},{timestamps:true})

const courseModel = mongoose.model("courses",courseSchema);

module.exports=courseModel;