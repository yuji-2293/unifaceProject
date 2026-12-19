import apiClient from '../lib/apiClient';
import { type TodoUpdateParams} from '../types/todoType';

export default async function updateTodo(
  id: number,
  params: TodoUpdateParams
): Promise<void> {
  try {
    await apiClient.put(`/todos/${id}`, params);
  } catch (error) {
    console.error('Failed to update todo:', error);
    throw error;
  }
}
