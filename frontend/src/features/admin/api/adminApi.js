import client from '../../../shared/api/client';

export const getAdminUsers = async () => {
  const { data } = await client.get('/admin/users');
  return data;
};

export const getUserTasksById = async (userId) => {
  const { data } = await client.get(`/admin/users/${userId}/tasks`);
  return data;
};

export const deleteAdminUser = async (userId) => {
  const { data } = await client.delete(`/admin/users/${userId}`);
  return data;
};
