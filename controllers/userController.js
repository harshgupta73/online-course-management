const bcryptjs = require('bcryptjs');
const userModel = require('../models/userModel');
const courseModel = require('../models/courseModel');

const regForm = async(req,res)=>{
    res.render("register")
}

const register = async(req,res)=>{
    try {
        const {fname,email,pass} = req.body;
        const hashpassword = await bcryptjs.hash(pass,10)
        await userModel.create({fname,email,pass:hashpassword})
        res.redirect("/login")
    } catch (error) {
        console.log(error)
    }
}

const logForm = async(req,res)=>{
    res.render("login")
}

const login = async(req,res)=>{
    try {
        const {email,pass}=req.body;
        const user = await userModel.findOne({email})
        if(user && await bcryptjs.compare(pass,user.pass)){
            req.session.fname = user.fname;
            req.session.userID = user._id;
            res.redirect("/dashboard")
        }
    } catch (error) {
        console.log(error)
    }
}

const dashboard = async (req,res)=>{
    try {
        if(req.session.fname){
            const courses = await courseModel.find().populate("author")
            res.render("dashboard",{fname:req.session.fname,userID:req.session.userID,courses})
        }
        else{
            res.redirect("/login")
        }
    } catch (error) {
        console.log(error)
    }
}

const logout = async(req,res)=>{
    try {
        await req.session.destroy(()=>{
            res.redirect("/login")
        })
    } catch (error) {
        console.log(error)
    }
}

module.exports={regForm,register,logForm,login,dashboard,logout}