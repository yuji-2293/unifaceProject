import { useMutation, useQueryClient } from '@tanstack/react-query';
import createTodo from '../api/createTodo';
import { type TodoParams } from '../types/todoType';
import { type TodoCreateResponse } from '../types/todoType';

export function useCreate() {
  const queryClient = useQueryClient();
  const mutation = useMutation<TodoCreateResponse, Error, TodoParams>({
    mutationFn: (params: TodoParams) => createTodo(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
  const createdTodo = mutation.data ? mutation.data : null;
  return { ...mutation, createdTodo };
}
