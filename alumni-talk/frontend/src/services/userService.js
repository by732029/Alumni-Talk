import api from './api'

export const userService = {
  getById: (id) => api.get(`/users/${id}`).then((res) => res.data),
  updateProfile: (payload) => api.put('/users/profile', payload).then((res) => res.data),
  getAllAlumni: () => api.get('/users/alumni').then((res) => res.data),
  getAllStudents: () => api.get('/users/students').then((res) => res.data),
}
