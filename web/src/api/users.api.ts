import apiClient from './client';
import { User, PaginatedResponse, UserRole } from '../types';

export interface UserFilters {
  page?: number;
  limit?: number;
  role?: UserRole;
  search?: string;
}

export const usersApi = {
  getAll: async (filters?: UserFilters): Promise<PaginatedResponse<User>> => {
    const response = await apiClient.get<PaginatedResponse<User>>('/users', {
      params: filters,
    });
    return response.data;
  },

  getById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  getDoctors: async (): Promise<User[]> => {
    const response = await apiClient.get<PaginatedResponse<User>>('/users', {
      params: { role: UserRole.DOCTOR, limit: 100 },
    });
    return response.data.data;
  },
};

