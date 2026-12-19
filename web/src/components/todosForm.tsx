import { useCreate } from '../hooks/useCreate';
import { type TodoParams } from '../types/todoType';
import { useState } from 'react';
import { toast } from 'sonner';

export const TodosForm = () => {
  const { isSuccess, isPending, mutate } = useCreate();
  const [content, setContent] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleCreateTodo = () => {
    if (isPending) return;
    const params: TodoParams = { content, dueDate };
    mutate(params, {
      onSuccess: () => {
        toast.success('Todo 作成成功');
        setContent('');
        setDueDate('');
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
