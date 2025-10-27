import axios from 'axios';
import { useAuthStore, type User } from '@/stores/authStore';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export { api };

// API Types
export interface Category {
  id: number;
  name: string;
  events?: Event[];
}

export interface Event {
  id: number;
  title: string;
  description?: string;
  city?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  number_places: number;
  createdBy: {
    id: number;
    username: string;
  };
  category: Category;
  registrations?: EventRegistration[];
  favorites?: Favorite[];
  allPhoto?: FileData[];
}

export interface EventRegistration {
  id: number;
  registrationDate: string;
  user: {
    id: number;
    username: string;
  };
  event: Event;
}

export interface Favorite {
  id: number;
  createdAt: string;
  user: {
    id: number;
    username: string;
  };
  event: Event;
}

export interface FileData {
  id: number;
  name: string;
  url: string;
}

// API Functions
export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    api.post('/auth/login', credentials),
  register: (data: { username: string; email: string; password: string }) =>
    api.post('/auth/register', data),
};

export const categoriesAPI = {
  getAll: () => api.get<Category[]>('/categories'),
  create: (data: Omit<Category, 'id'>) => api.post<Category>('/categories', data),
  update: (data: Category) => api.put<Category>('/categories', data),
  delete: (id: number) => api.delete(`/categories/${id}`),
};

export const eventsAPI = {
  getAll: (params?: { category?: string; city?: string; date?: string }) =>
    api.get<Event[]>('/events', { params }),
  getById: (id: number) => api.get<Event>(`/events/${id}`),
  create: (data: Omit<Event, 'id' | 'createdAt' | 'createdBy'>) =>
    api.post<Event>('/events', data),
  update: (data: Event) => api.put<Event>('/events', data),
  delete: (id: number) => api.delete(`/events/${id}`),
};

export const favoritesAPI = {
  getAll: () => api.get<Favorite[]>('/favorites'),
  create: (eventId: number) => api.post<Favorite>('/favorites', { eventId }),
  delete: (id: number) => api.delete(`/favorites/${id}`),
};

export const registrationsAPI = {
  getAll: () => api.get<EventRegistration[]>('/eventsRegister'),
  create: (eventId: number) =>
    api.post<EventRegistration>('/eventsRegister', { eventId }),
  delete: (id: number) => api.delete(`/eventsRegister/${id}`),
};

export const usersAPI = {
  getAll: () => api.get<User[]>('/users'),
  create: (data: Omit<User, 'id' | 'createdAt'>) => api.post<User>('/users', data),
  update: (data: User) => api.put<User>('/users', data),
  delete: (id: number) => api.delete(`/users/${id}`),
};