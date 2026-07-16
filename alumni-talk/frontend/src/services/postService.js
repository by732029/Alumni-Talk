import api from './api'

export const postService = {
  getAll: () => api.get('/posts').then((res) => res.data),
  getById: (id) => api.get(`/posts/${id}`).then((res) => res.data),
  create: (payload) => api.post('/posts', payload).then((res) => res.data),
  remove: (id) => api.delete(`/posts/${id}`),
}

export const commentService = {
  getForPost: (postId) => api.get(`/comments/post/${postId}`).then((res) => res.data),
  create: (payload) => api.post('/comments', payload).then((res) => res.data),
}
