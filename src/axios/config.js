import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:8000/api',
});

// Tự động đính kèm token vào mọi request nếu có
instance.interceptors.request.use((config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default instance;