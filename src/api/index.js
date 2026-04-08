import api from './client'

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/owners/register', data),
  login: (data) => api.post('/owners/login', data),
  getProfile: () => api.get('/owners/profile'),
}

// Gym APIs
export const gymAPI = {
  getAll: (params) => api.get('/gyms', { params }),
  getById: (id) => api.get(`/gyms/${id}`),
  create: (data) => api.post('/gyms', data),
  update: (id, data) => api.put(`/gyms/${id}`, data),
  delete: (id) => api.delete(`/gyms/${id}`),
}

// Owner APIs
export const ownerAPI = {
  getAll: (params) => api.get('/owners', { params }),
  getById: (id) => api.get(`/owners/${id}`),
  create: (data) => api.post('/owners', data),
  update: (id, data) => api.put(`/owners/${id}`, data),
  delete: (id) => api.delete(`/owners/${id}`),
}

// Plan APIs
export const planAPI = {
  getAll: (params) => api.get('/plans', { params }),
  getById: (id) => api.get(`/plans/${id}`),
  create: (data) => api.post('/plans', data),
  update: (id, data) => api.put(`/plans/${id}`, data),
  delete: (id) => api.delete(`/plans/${id}`),
}

// Member APIs
export const memberAPI = {
  getAll: (params) => api.get('/members', { params }),
  getById: (id) => api.get(`/members/${id}`),
  create: (data) => api.post('/members', data),
  update: (id, data) => api.put(`/members/${id}`, data),
  delete: (id) => api.delete(`/members/${id}`),
  getExpiring: (params) => api.get('/members/expiring/plans', { params }),
  getActive: (params) => api.get('/members/status/active', { params }),
  getExpired: (params) => api.get('/members/status/expired', { params }),
}

// Dashboard APIs
export const dashboardAPI = {
  getSummary: () => api.get('/dashboard/summary'),
  getMembersInsights: () => api.get('/dashboard/members-insights'),
  getRevenueInsights: () => api.get('/dashboard/revenue-insights'),
  getGymStats: () => api.get('/dashboard/gym-stats'),
  getRecentActivity: () => api.get('/dashboard/recent-activity'),
}
