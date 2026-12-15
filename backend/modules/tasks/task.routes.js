import express from 'express';
import * as taskController from './task.controller.js';
import protect from '../../shared/middleware/authMiddleware.js';
import validateRequest from '../../shared/middleware/validateRequest.js';
import { createTaskValidation, updateTaskValidation } from './task.validation.js';

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(taskController.getTasks)
  .post(createTaskValidation, validateRequest, taskController.createTask);

router
  .route('/:id')
  .put(updateTaskValidation, validateRequest, taskController.updateTask)
  .delete(taskController.deleteTask);

export default router;
