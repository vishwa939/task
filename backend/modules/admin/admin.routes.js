import express from 'express';
import * as adminController from './admin.controller.js';
import protect from '../../shared/middleware/authMiddleware.js';
import authorizeRoles from '../../shared/middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect, authorizeRoles('admin'));

router.get('/users', adminController.getUsers);
router.get('/users/:id/tasks', adminController.getUserTasks);
router.delete('/users/:id', adminController.deleteUser);

export default router;
