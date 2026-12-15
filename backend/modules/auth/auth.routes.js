import express from 'express';
import * as authController from './auth.controller.js';
import validateRequest from '../../shared/middleware/validateRequest.js';
import protect from '../../shared/middleware/authMiddleware.js';
import { registerValidation, loginValidation } from './auth.validation.js';

const router = express.Router();

router.post('/register', registerValidation, validateRequest, authController.register);
router.post('/login', loginValidation, validateRequest, authController.login);
router.get('/me', protect, authController.getMe);

export default router;
