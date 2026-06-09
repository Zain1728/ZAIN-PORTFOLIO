import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const sendContactMessage = (payload) => api.post('/contact', payload);
export const fetchContacts = () => api.get('/contact');

export default api;
