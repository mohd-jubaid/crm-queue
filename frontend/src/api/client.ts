import axios from 'axios';
import Swal from "sweetalert2";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1'
});

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.response?.data.message === 'Unauthorized') {
        Swal.fire({
        icon: "warning",
        title: "Your session has expired. Redirecting you to the login page",
        timer: 5000,
        timerProgressBar: true,
        showConfirmButton: false,
        allowOutsideClick: false,
      }).then(() => {
        localStorage.clear();
        window.location.href = '/login';
      });
    }

    return Promise.reject(error);
  }
);