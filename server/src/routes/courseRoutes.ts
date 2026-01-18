import express from 'express';
import { createCourse, enrollInCourse, getAllCourses, getCourseById } from '../controllers/courseController.js';
import { protect } from '../middleware/auth.js';
import { completeCourseSession } from '../controllers/courseController.js';

const router = express.Router();

router.get('/all', getAllCourses);
router.get('/:id', getCourseById);
// Both routes are PROTECTED (User must be logged in)
router.post('/create', protect, createCourse);
router.post('/enroll/:id', protect, enrollInCourse);
// This route triggers the 'Teaching' reward logic 
router.post('/complete/:id', protect, completeCourseSession);


export default router;