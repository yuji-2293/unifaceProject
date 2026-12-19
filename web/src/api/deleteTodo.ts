import apiClient from '../lib/apiClient';

export default async function deleteTodo(id: number) {
  try{
    await apiClient.delete(`/todos/${id}`);
  } catch (error) {
    console.error('Failed to delete todo:', error);
    throw error;
  }
  }