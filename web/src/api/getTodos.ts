import apiClient from '../lib/apiClient';
import { type TodoResponse } from '../types/todoType';

export default async function getTodos() {
  try {
    const res = await apiClient.get<TodoResponse>('/todos');
    return res.data;
  } catch (error) {
    console.error('Failed to fetch todos:', error);
    throw error;
  }
}
