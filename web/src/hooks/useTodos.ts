import { useQuery } from '@tanstack/react-query';
import getTodos from '../api/getTodos';
import { type TodoResponse } from '../types/todoType';

export function useTodos() {
  const query = useQuery<TodoResponse>({
    queryKey: ['todos'],
    queryFn: getTodos,
  });
  const todos = query.data || [];
  return {
    todos,
    ...query,
  };
}
