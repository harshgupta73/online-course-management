const mongoose = require('mongoose');

const connectDB= ()=>{
    mongoose.connect("mongodb://localhost:27017/course_management_session")
    .then(() => {
        console.log("connected")
    }).catch((err) => {
        console.log(err)
    });
}

module.exports={connectDB}