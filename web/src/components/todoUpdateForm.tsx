import { useUpdate } from '../hooks/useUpdate';
import { type TodoProps } from '../types/todoType';

export const TodoUpdateForm = ({
  editId,
  content,
  isCompleted,
  dueDate,
  setEditId,
  setContent,
  setIsCompleted,
  setDueDate,
}: TodoProps) => {
  const { mutate, isError, isPending } = useUpdate();

  const updateTodo = (id: number) => {
    mutate(
      {
        id,
        params: {
          content,
          dueDate,
          isCompleted,
        },
      },
      {
        onSuccess: () => {
          setContent('');
          setDueDate('');
          setIsCompleted(false);
          setEditId(null);
        },
      }
    );
  };
  return (
    <div className="updateForm">
      {isPending && <div>Loading...</div>}
      {isError && <div>Error updating todo.</div>}
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
      />
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={(e) => setIsCompleted(e.target.checked)}
      />
      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <button disabled={isPending} onClick={() => editId !== null && updateTodo(editId)}>
        Update
      </button>
    </div>
  );
};
