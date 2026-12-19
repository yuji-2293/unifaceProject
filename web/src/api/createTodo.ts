import apiClient from '../lib/apiClient';
import { type TodoParams } from '../types/todoType';
import { type TodoResponse } from '../types/todoType';

export default async function (params: TodoParams): Promise<TodoResponse> {
  try {
    const res = await apiClient.post<TodoResponse>('/todos', params);
    return res.data;
  } catch (error) {
    console.error('Failed to create todo:', error);
    throw error;
  }
}
