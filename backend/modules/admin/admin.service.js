import User from '../auth/user.model.js';
import Task from '../tasks/task.model.js';

/**
 * Fetch all users with per-user task counts and overall system stats.
 */
export const getAllUsersWithStats = async () => {
  const users = await User.find().select('-password').sort({ createdAt: -1 }).lean();

  const taskStats = await Task.aggregate([
    {
      $group: {
        _id: '$user',
        totalTasks: { $sum: 1 },
        pendingTasks: {
          $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] },
        },
        completedTasks: {
          $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] },
        },
      },
    },
  ]);

  const statsMap = new Map(taskStats.map((s) => [s._id.toString(), s]));

  const usersWithStats = users.map((u) => {
    const s = statsMap.get(u._id.toString()) || {
      totalTasks: 0,
      pendingTasks: 0,
      completedTasks: 0,
    };
    return {
      ...u,
      totalTasks: s.totalTasks,
      pendingTasks: s.pendingTasks,
      completedTasks: s.completedTasks,
    };
  });

  const totalTasks = await Task.countDocuments();

  return {
    totalUsers: users.length,
    totalTasks,
    users: usersWithStats,
  };
};

/**
 * Fetch a specific user's profile and all their tasks.
 */
export const getUserTasks = async (userId) => {
  const user = await User.findById(userId).select('-password').lean();
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  const tasks = await Task.find({ user: userId }).sort({ createdAt: -1 }).lean();
  return { user, tasks };
};

/**
 * Delete a user and all of their tasks (preventing self-deletion).
 */
export const deleteUserAndTasks = async (targetUserId, currentAdminId) => {
  if (targetUserId === currentAdminId) {
    const err = new Error('Admins cannot delete their own account');
    err.statusCode = 400;
    throw err;
  }

  const user = await User.findById(targetUserId);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  await Task.deleteMany({ user: targetUserId });
  await user.deleteOne();
  return { id: targetUserId };
};
