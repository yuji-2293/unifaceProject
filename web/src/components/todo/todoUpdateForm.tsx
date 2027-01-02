import { useUpdate } from '../../hooks/useUpdate';
import { type TodoProps } from '../../types/todoType';
import { toast } from 'sonner';
import { todoFormValidation, type TodoFormValidation } from '../../validations/todoFormValidation';
import { useState } from 'react';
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
  const { mutate, isPending } = useUpdate();
  const [validationErrors, setValidationErrors] = useState<TodoFormValidation>({});

  const updateTodo = (id: number) => {
    if (isPending) return;
    const errors = todoFormValidation(content, dueDate);
    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) return;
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
          toast.success('Todo 更新成功');
          setContent('');
          setDueDate('');
          setIsCompleted(false);
          setEditId(null);
        },
        onError: () => {
          toast.error('Todo 更新失敗');
        },
      }
    );
  };
  const handleContentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContent(e.target.value);
    setValidationErrors((prev) => ({ ...prev, content: undefined }));
  };

  const handleDueDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDueDate(e.target.value);
    setValidationErrors((prev) => ({ ...prev, dueDate: undefined }));
  };
  const contentInvalid = Boolean(validationErrors.content);
  const dueDateInvalid = Boolean(validationErrors.dueDate);
  return (
    <div className="todo-update-form">
      {isPending && <p>Loading...</p>}

      <div className="updateForm bg-rose-400">
        <div className="content-form bg-rose-200">
          {validationErrors.content && (
            <p className="text-xl text-red-500">{validationErrors.content}</p>
          )}
          <label htmlFor="content">Content:</label>
          <input
            id="content"
            type="text"
            value={content}
            onChange={handleContentChange}
            placeholder="Content"
            className={contentInvalid ? 'border-gray-500 focus-visible:ring-red-500' : ''}
          />
        </div>
        <div className="is-completed-form bg-rose-300 flex items-center justify-center p-2">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={(e) => setIsCompleted(e.target.checked)}
          />
        </div>

        <div className="due-date-form bg-rose-100">
          {validationErrors.dueDate && (
            <p className="text-xl text-red-500">{validationErrors.dueDate}</p>
          )}
          <input
            type="date"
            value={dueDate}
            onChange={handleDueDateChange}
            className={dueDateInvalid ? 'border-gray-500 focus-visible:ring-red-500' : ''}
          />
        </div>

        <button disabled={isPending} onClick={() => editId !== null && updateTodo(editId)}>
          Update
        </button>
      </div>
    </div>
  );
};
