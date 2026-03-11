import express from 'express';
import { calculateReadiness, getStudentSkills } from '../controllers/studentController.js';

const router = express.Router();

router.post('/readiness', calculateReadiness);
router.get('/skills', getStudentSkills);

export default router;
