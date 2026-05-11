import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const loginUser = (data) => api.post('/auth/login', data).then((r) => r.data);
export const registerUser = (data) => api.post('/auth/register', data).then((r) => r.data);

export const fetchDoctors = () => api.get('/doctors').then((r) => r.data);
export const fetchPendingDoctors = () => api.get('/doctors/pending').then((r) => r.data);
export const approveDoctor = (id) => api.put(`/doctors/${id}/approve`).then((r) => r.data);
export const fetchDoctorBySpecialization = (spec) => api.get(`/doctors/by-specialization?spec=${encodeURIComponent(spec)}`).then((r) => r.data);
export const getDoctorProfile = () => api.get('/doctors/profile').then((r) => r.data);
export const updateDoctorProfile = (data) => api.put('/doctors/profile', data).then((r) => r.data);
export const getDoctorPatients = () => api.get('/doctors/patients').then((r) => r.data);

export const fetchAppointments = () => api.get('/appointments').then((r) => r.data);
export const bookAppointment = (data) => api.post('/appointments', data).then((r) => r.data);
export const updateAppointment = (id, data) => api.put(`/appointments/${id}`, data).then((r) => r.data);
