import api from './api'

export const messageService = {
  send: (payload) => api.post('/messages/send', payload).then((res) => res.data),
  getConversation: (userId) => api.get(`/messages/conversation/${userId}`).then((res) => res.data),
}
