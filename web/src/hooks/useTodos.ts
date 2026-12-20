import { useQuery } from '@tanstack/react-query';
import getTodos from '../api/getTodos';
import { type TodoResponse, type TodoFilterParams } from '../types/todoType';

export function useTodos(params?: TodoFilterParams) {
  const query = useQuery<TodoResponse>({
    queryKey: ['todos', params],
    queryFn: () => getTodos(params),
  });
  const todos = query.data || [];
  return {
    todos,
    ...query,
  };
}
