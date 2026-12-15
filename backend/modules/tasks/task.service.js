import Task from './task.model.js';

/**
 * Fetch tasks belonging to the authenticated user with optional search and status filters.
 */
export const getTasksByUser = async (
  userId,
  { search, status, priority, dueFilter, sortBy, order, page = 1, limit = 10 }
) => {
  const query = { user: userId };

  if (status && ['Pending', 'Completed'].includes(status)) {
    query.status = status;
  }

  if (priority && ['High', 'Medium', 'Low'].includes(priority)) {
    query.priority = priority;
  }

  if (dueFilter) {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const endOfToday = new Date(startOfToday);
    endOfToday.setHours(23, 59, 59, 999);

    if (dueFilter === 'today') {
      query.dueDate = { $gte: startOfToday, $lte: endOfToday };
    } else if (dueFilter === 'week') {
      const endOfWeek = new Date(startOfToday);
      endOfWeek.setDate(endOfWeek.getDate() + 7);
      endOfWeek.setHours(23, 59, 59, 999);
      query.dueDate = { $gte: startOfToday, $lte: endOfWeek };
    } else if (dueFilter === 'overdue') {
      query.dueDate = { $lt: startOfToday };
      query.status = 'Pending';
    }
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    query.$or = [{ title: regex }, { description: regex }];
  }

  const allowedSortFields = ['dueDate', 'createdAt', 'priority'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const sortOrder = order === 'asc' ? 1 : -1;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));
  const skip = (pageNum - 1) * limitNum;

  const [tasks, total, totalTasks, pendingTasks, completedTasks] = await Promise.all([
    Task.find(query).sort({ [sortField]: sortOrder }).skip(skip).limit(limitNum),
    Task.countDocuments(query),
    Task.countDocuments({ user: userId }),
    Task.countDocuments({ user: userId, status: 'Pending' }),
    Task.countDocuments({ user: userId, status: 'Completed' }),
  ]);

  return {
    tasks,
    total,
    page: pageNum,
    totalPages: Math.max(1, Math.ceil(total / limitNum)),
    stats: { totalTasks, pendingTasks, completedTasks },
  };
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
