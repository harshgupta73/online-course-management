const courseModel = require("../models/courseModel");

const addCourseForm = async(req,res)=>{
    res.render("addCourseForm")
}

const addCourse = async(req,res)=>{
    try {
        const {cname,trainer,duration,fees}=req.body;
        await courseModel.create({cname,trainer,duration,fees,author:req.session.userID})
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error)
    }
}

const updateCourseForm = async(req,res)=>{
    try {
        const course = await courseModel.findById(req.params.id)

        if(!course.author){
            return res.send("Blog Not Found")
        }

        if(!course.author.equals(req.session.userID)){
            return res.status(403).send("Unauthorized access")
        }
        res.render("updateCourseForm",{course})
    } catch (error) {
        console.log(error)
    }
}

const updateCourse = async(req,res)=>{
    try {
        const {cname,trainer,duration,fees} = req.body;
        const course = await courseModel.findOneAndUpdate({_id:req.params.id,author:req.session.userID},{cname,trainer,duration,fees},{new:true,runValidators:true})
        if(!course){
           return res.status(403).send("Unauthorized access")
        }
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error)
    }
}

const deleteCourse = async(req,res)=>{
    try {
        const course = await courseModel.findOneAndDelete({_id:req.params.id,author:req.session.userID})
        if(!course){
            return res.status(403).send("Unauthorized access")
        }
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error)
    }
}

module.exports={addCourseForm,addCourse,updateCourseForm,updateCourse,deleteCourse}