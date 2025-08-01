import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3001',
});

export const register = (userData) => API.post('/signup', userData);
export const login = (credentials) => API.post('/signin', credentials);