import updateTodo from '../api/updateTodo';
import { type TodoUpdateParams } from '../types/todoType';
import { useQueryClient, useMutation } from '@tanstack/react-query';
export function useUpdate() {
  const queryClient = useQueryClient();
  const mutation = useMutation<void, Error, { id: number; params: TodoUpdateParams }>({
    mutationFn: ({ id, params }) => updateTodo(id, params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
  return { ...mutation };
}
