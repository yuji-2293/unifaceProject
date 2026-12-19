import apiClient from '../lib/apiClient';
import { type TodoUpdateParams, type TodoUpdateResponse } from '../types/todoType';

export default async function updateTodo(
  id: number,
  params: TodoUpdateParams
): Promise<TodoUpdateResponse> {
  try {
    const res = await apiClient.put<TodoUpdateResponse>(`/todos/${id}`, params);
    return res.data;
  } catch (error) {
    console.error('Failed to update todo:', error);
    throw error;
  }
}
