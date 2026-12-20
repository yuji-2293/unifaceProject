import { useCreate } from '../hooks/useCreate';
import { type TodoParams } from '../types/todoType';
import { useState } from 'react';
import { toast } from 'sonner';

export const TodosForm = () => {
  const { isSuccess, isPending, mutate } = useCreate();
  const [content, setContent] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [dueDate, setDueDate] = useState('');

  const handleCreateTodo = () => {
    if (isPending) return;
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
  return (
    <div>
      {isPending && <p>Loading...</p>}
      {isSuccess && <p>Todo created successfully!</p>}

      <div className="todos-form bg-rose-400">
        <div className="content-form bg-rose-200">
          <label htmlFor="content">Content:</label>
          <input
            id="content"
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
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
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <button onClick={handleCreateTodo} disabled={isPending}>
            Create Todo
          </button>
        </div>
      </div>
    </div>
  );
};
