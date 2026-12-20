import apiClient from '../lib/apiClient';
import { type TodoResponse, type TodoFilterParams } from '../types/todoType';

export default async function getTodos(params?: TodoFilterParams) {
  try {
    const res = await apiClient.get<TodoResponse>('/todos', {
      params: {
        isCompleted: params?.isCompleted,
      },
    });
    return res.data;
  } catch (error) {
    console.error('Failed to fetch todos:', error);
    throw error;
  }
}
