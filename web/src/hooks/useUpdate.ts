import updateTodo from '../api/updateTodo';
import { type TodoUpdateParams, type TodoUpdateResponse } from '../types/todoType';
import { useQueryClient, useMutation } from '@tanstack/react-query';
export function useUpdate() {
  const queryClient = useQueryClient();
  const mutation = useMutation<TodoUpdateResponse, Error, { id: number; params: TodoUpdateParams }>(
    {
      mutationFn: ({ id, params }) => updateTodo(id, params),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['todos'] });
      },
    }
  );
  const updatedTodo = mutation.data;
  return { ...mutation, updatedTodo };
}
