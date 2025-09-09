import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL; // API base URL from secure .env file

// Create an Axios instance for user
const userAxiosInstance = axios.create({
    baseURL: apiBaseUrl,
    timeout: 30000, // Set a timeout for requests
});

// Create an Axios instance for admin
const adminAxiosInstance = axios.create({
    baseURL: apiBaseUrl,
    timeout: 30000, // Set a timeout for requests
});

// Request interceptor for user
userAxiosInstance.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
        config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
}, (error) => {
    console.error('Request Error:', error.message);
    return Promise.reject(error);
});

// Request interceptor for admin
adminAxiosInstance.interceptors.request.use((config) => {
    const adminAccessToken = localStorage.getItem('adminAccessToken');
    if (adminAccessToken) {
        config.headers['Authorization'] = `Bearer ${adminAccessToken}`;
    }
    return config;
}, (error) => {
    console.error('Request Error:', error.message);
    return Promise.reject(error);
});

// Response interceptor for user
userAxiosInstance.interceptors.response.use((response) => {
    return response;
}, async (error) => {
    console.error('Network or server error:', error.message);

    if (!error.response) {
        console.error('The request was made but no response was received.');
    } else {
        console.error('Error response data:', error.response.data);
        console.error('Error status:', error.response.status);
        console.error('Error headers:', error.response.headers);
    }

    const originalRequest = error.config;

    // Handle token refresh if unauthorized
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            const response = await axios.post(`${apiBaseUrl}/refresh-token/`, { refresh: refreshToken });
            const { access } = response.data;
            localStorage.setItem('accessToken', access);
            originalRequest.headers['Authorization'] = `Bearer ${access}`;
            return userAxiosInstance(originalRequest);
        } catch (refreshError) {
            console.error('Refresh token failed', refreshError);
            // Clear localStorage and redirect to login
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            window.location.href = '/login'; // Redirect to login page
        }
    }

    return Promise.reject(error);
});

// Response interceptor for admin
adminAxiosInstance.interceptors.response.use((response) => {
    return response;
}, async (error) => {
    console.error('Network or server error:', error.message);

    if (!error.response) {
        console.error('The request was made but no response was received.');
    } else {
        console.error('Error response data:', error.response.data);
        console.error('Error status:', error.response.status);
        console.error('Error headers:', error.response.headers);
    }

    const originalRequest = error.config;

    // Handle token refresh if unauthorized
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
            const adminRefreshToken = localStorage.getItem('adminRefreshToken');
            const response = await axios.post(`${apiBaseUrl}/refresh-token/`, { refresh: adminRefreshToken });
            const { access } = response.data;
            localStorage.setItem('adminAccessToken', access);
            originalRequest.headers['Authorization'] = `Bearer ${access}`;
            return adminAxiosInstance(originalRequest);
        } catch (refreshError) {
            console.error('Refresh token failed', refreshError);
            // Clear localStorage and redirect to admin login
            localStorage.removeItem('adminAccessToken');
            localStorage.removeItem('adminRefreshToken');
            window.location.href = '/admin/'; // Redirect to admin login page
        }
    }

    return Promise.reject(error);
});

export { userAxiosInstance, adminAxiosInstance };

