import apiClient from '../lib/apiClient';
import { type TodoParams } from '../types/todoType';
import { type TodoCreateResponse } from '../types/todoType';

export default async function (params: TodoParams): Promise<TodoCreateResponse> {
  try {
    const res = await apiClient.post<TodoCreateResponse>('/todos', params);
    return res.data;
  } catch (error) {
    console.error('Failed to create todo:', error);
    throw error;
  }
}
