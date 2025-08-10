// services/api.ts
import axios from 'axios';
import { UserListResponse } from './user_interfaces';

const API_BASE_URL = 'http://localhost:4000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const userAPI = {
  getUsers: async (): Promise<UserListResponse> => {
    try {
      const response = await apiClient.get<UserListResponse>('/api/users');
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw new Error('Failed to fetch users');
    }
  },
};