const express = require('express');
const { addCourseForm, addCourse, updateCourseForm, updateCourse, deleteCourse } = require('../controllers/courseController');

const courseRouter = express.Router()

courseRouter.get("/addCourseForm",addCourseForm)
courseRouter.post("/addCourse",addCourse)
courseRouter.get("/updateCourseForm/:id",updateCourseForm)
courseRouter.patch("/updateCourse/:id",updateCourse)
courseRouter.delete("/deleteCourse/:id",deleteCourse)

module.exports=courseRouter