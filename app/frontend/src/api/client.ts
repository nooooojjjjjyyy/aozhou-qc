import axios from 'axios';

const api = axios.create({ baseURL: '/aozhou/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;

export const authAPI = {
  login: (data: { username: string; password: string }) => api.post('/auth/login', data),
  register: (data: any) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
};

export const masterAPI = {
  productLines: () => api.get('/product-lines'),
  components: (product_line_id?: number) => api.get('/components', { params: { product_line_id } }),
  createComponent: (data: any) => api.post('/components', data),
  processRoutes: (component_id?: number) => api.get('/process-routes', { params: { component_id } }),
  getRoute: (id: number) => api.get(`/process-routes/${id}`),
  createRoute: (data: any) => api.post('/process-routes', data),
};

export const itpAPI = {
  list: (params?: any) => api.get('/itps', { params }),
  get: (id: number) => api.get(`/itps/${id}`),
  create: (data: any) => api.post('/itps', data),
  update: (id: number, data: any) => api.patch(`/itps/${id}`, data),
  addItem: (itpId: number, data: any) => api.post(`/itps/${itpId}/items`, data),
  deleteItem: (itpId: number, itemId: number) => api.delete(`/itps/${itpId}/items/${itemId}`),
  close: (id: number) => api.post(`/itps/${id}/close`),
};

export const jobLogAPI = {
  list: (params?: any) => api.get('/job-logs', { params }),
  get: (id: number) => api.get(`/job-logs/${id}`),
  create: (data: any) => api.post('/job-logs', data),
  sign: (logId: number, stepId: number, data: any) => api.post(`/job-logs/${logId}/steps/${stepId}/sign`, data),
  punchList: (params?: any) => api.get('/punch-list', { params }),
};

export const usersAPI = {
  list: () => api.get('/users'),
  create: (data: any) => api.post('/users', data),
};

export const workshopAPI = {
  list: () => api.get('/workshops'),
  create: (data: any) => api.post('/workshops', data),
  update: (id: number, data: any) => api.patch(`/workshops/${id}`, data),
  delete: (id: number) => api.delete(`/workshops/${id}`),
};
