import axios from 'axios';

// Define the base URL for the backend API
const API_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

// Create an Axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Axios interceptor to add the JWT token to requests if it exists
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- Authentication APIs ---

export const registerUser = async (userData: any) => {
  const response = await apiClient.post('/auth/register', userData);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  return response.data;
};

export const loginUser = async (credentials: any) => {
  const response = await apiClient.post('/auth/login', credentials);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem('token');
};


// --- Student APIs ---

export const calculateReadiness = async (data: { skills: string[], projectExperience: string, codingComfort: string }) => {
  const response = await apiClient.post('/student/readiness', data);
  return response.data;
};


// --- Resume APIs ---

export const uploadResume = async (file: File, studentId?: string) => {
  const formData = new FormData();
  formData.append('resume', file);
  if (studentId) {
      formData.append('studentId', studentId);
  }

  // Override content-type specifically for file uploads
  const response = await apiClient.post('/resume/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};


// --- AI Career Tutor APIs ---

export const askCareerTutor = async (question: string) => {
  const response = await apiClient.post('/ai/chat', { question });
  return response.data;
};


// --- Quiz APIs ---

export const generateQuiz = async (skill: string) => {
  const response = await apiClient.get(`/quiz/generate?skill=${encodeURIComponent(skill)}`);
  return response.data;
};

export default apiClient;
