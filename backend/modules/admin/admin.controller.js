import * as adminService from './admin.service.js';

export const getUsers = async (req, res, next) => {
  try {
    const data = await adminService.getAllUsersWithStats();
    res.status(200).json({ success: true, ...data });
  } catch (error) {
    next(error);
  }
};

export const getUserTasks = async (req, res, next) => {
  try {
    const data = await adminService.getUserTasks(req.params.id);
    res.status(200).json({ success: true, ...data });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    await adminService.deleteUserAndTasks(req.params.id, req.user.id);
    res.status(200).json({ success: true, message: 'User and their tasks deleted' });
  } catch (error) {
    next(error);
  }
};
