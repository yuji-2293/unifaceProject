import deleteTodo from '../api/deleteTodo';
import { useQueryClient, useMutation } from '@tanstack/react-query';

export function useDelete() {
  const queryClient = useQueryClient();
  const mutation = useMutation<void, Error, number>({
    mutationFn: (id) => deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
  return { ...mutation };
}
