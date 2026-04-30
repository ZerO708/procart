import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'https://ecommerce.routemisr.com/api/v1',
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.token = token;
  }
  return config;
});
