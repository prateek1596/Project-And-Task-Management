import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8082/api/auth', // match your backend base path
});

// Register user
export const registerUser = (userData) => API.post('/register', userData);

// Login user
export const loginUser = (userData) => API.post('/login', userData);
