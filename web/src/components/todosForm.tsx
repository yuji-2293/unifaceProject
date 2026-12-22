import { useCreate } from '../hooks/useCreate';
import { type TodoParams } from '../types/todoType';
import { useState } from 'react';
import { toast } from 'sonner';
import { todoFormValidation, type TodoFormValidation } from '../validations/todoFormValidation';

export const TodosForm = () => {
  const { isPending, mutate } = useCreate();
  const [content, setContent] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [dueDate, setDueDate] = useState('');
  const [validationErrors, setValidationErrors] = useState<TodoFormValidation>({});

  const handleCreateTodo = () => {
    if (isPending) return;
    const errors = todoFormValidation(content, dueDate);
    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) return;

    // errorsがない場合のみ、Todoを作成する
    const params: TodoParams = { content, dueDate, isCompleted };
    mutate(params, {
      onSuccess: () => {
        toast.success('Todo 作成成功');
        setContent('');
        setDueDate('');
        setIsCompleted(false);
      },
      onError: () => {
        toast.error('Todo 作成失敗');
      },
    });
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
    <div className="todos-form-container">
      {isPending && <p>Loading...</p>}

      <div className="todos-form bg-rose-400">
        <div className="content-form bg-rose-200">
          {validationErrors.content && (
            <p className="text-xl text-red-500">{validationErrors.content}</p>
          )}
          <label htmlFor="content">Content:</label>
          <input
            id="content"
            className={contentInvalid ? 'border-gray-500 focus-visible:ring-red-500' : ''}
            type="text"
            value={content}
            onChange={handleContentChange}
          />
        </div>
        <div className="is-completed-form bg-rose-300 flex items-center justify-center p-2">
          <label htmlFor="isCompleted">Completed:</label>
          <div className="mx-2">
            <input
              className="w-5 h-5 rounded accent-blue-600 cursor-pointer focus:ring-2 focus:ring-blue-500 active:outline-none"
              id="isCompleted"
              type="checkbox"
              checked={isCompleted}
              onChange={() => setIsCompleted(!isCompleted)}
            />
          </div>
          <div
            className={`${isCompleted ? 'bg-green-200' : 'bg-gray-200'} is-completed-status py-1 px-2 rounded`}
          >
            {isCompleted ? '✔️ 完了' : '未完了'}
          </div>
        </div>
        <div className="due-date-form bg-rose-100">
          <label htmlFor="dueDate">Due Date:</label>
          {validationErrors.dueDate && (
            <p className="text-xl text-red-500">{validationErrors.dueDate}</p>
          )}
          <input
            id="dueDate"
            className={dueDateInvalid ? 'border-gray-500 focus-visible:ring-red-500' : ''}
            type="date"
            value={dueDate}
            onChange={handleDueDateChange}
          />
          <button onClick={handleCreateTodo} disabled={isPending}>
            Create Todo
          </button>
        </div>
      </div>
    </div>
  );
};
