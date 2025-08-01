import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001', // Ensure this matches your backend port
});

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const getJobs = () => api.get('/jobs');
export const createJob = (jobData) => api.post('/jobs', jobData);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);