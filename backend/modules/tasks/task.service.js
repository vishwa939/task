import Task from './task.model.js';

/**
 * Fetch tasks belonging to the authenticated user with optional search and status filters.
 */
export const getTasksByUser = async (userId, { search, status, priority, sortBy, order }) => {
  const query = { user: userId };

  if (status && ['Pending', 'Completed'].includes(status)) {
    query.status = status;
  }

  if (priority && ['High', 'Medium', 'Low'].includes(priority)) {
    query.priority = priority;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    query.$or = [{ title: regex }, { description: regex }];
  }

  const allowedSortFields = ['dueDate', 'createdAt', 'priority'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const sortOrder = order === 'asc' ? 1 : -1;

  return Task.find(query).sort({ [sortField]: sortOrder });
};

/**
 * Create a new task owned by the authenticated user.
 */
export const createTask = async (userId, payload) => {
  return Task.create({ ...payload, user: userId });
};

/**
 * Update a task after verifying ownership.
 */
export const updateTask = async (taskId, userId, payload) => {
  const task = await Task.findById(taskId);
  if (!task) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }

  if (task.user.toString() !== userId) {
    const err = new Error('Forbidden: you do not own this task');
    err.statusCode = 403;
    throw err;
  }

  Object.assign(task, payload);
  return task.save();
};

/**
 * Delete a task after verifying ownership.
 */
export const deleteTask = async (taskId, userId) => {
  const task = await Task.findById(taskId);
  if (!task) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }

  if (task.user.toString() !== userId) {
    const err = new Error('Forbidden: you do not own this task');
    err.statusCode = 403;
    throw err;
  }

  await task.deleteOne();
  return { id: taskId };
};
