import { useTodos } from '../hooks/useTodos';
import { useDelete } from '../hooks/useDelete';
import { type Todo } from '../types/todoType';
import { TodoUpdateForm } from './todoUpdateForm';
import { useState } from 'react';
import { toast } from 'sonner';

type TodoEditProps = Pick<Todo, 'id' | 'content' | 'isCompleted' | 'dueDate'>;

export const TodosIndex = () => {
  const { todos, isLoading, isError } = useTodos();
  const { mutate } = useDelete();
  const [editId, setEditId] = useState<number | null>(null);
  const [content, setContent] = useState<string>('');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [dueDate, setDueDate] = useState<string>('');

  const handleEditClick = (todo: TodoEditProps) => {
    setEditId(todo.id);
    setContent(todo.content);
    setIsCompleted(todo.isCompleted);
    setDueDate(todo.dueDate);
  };

  const handleDeleteClick = (id: number) => {
    mutate(id, {
      onSuccess: () => {
        toast.success('Todo 削除成功');
      },
      onError: () => {
        toast.error('Todo 削除失敗');
      },
    });
  };

  //toSorted: 比較結果を元に新しい配列を返す
  const sortedTodos = todos.toSorted((x, y) => {
    const boolTodo = Number(x.isCompleted) - Number(y.isCompleted);
    if (boolTodo !== 0) return boolTodo;
    return new Date(x.dueDate).getTime() - new Date(y.dueDate).getTime();
  });

  return (
    <div>
      {isLoading && <div>Loading...</div>}
      {isError && <div>Error loading todos.</div>}
      {todos.length === 0 ? (
        <div>
          <p>データが未作成です。</p>
        </div>
      ) : null}
      <ul>
        {sortedTodos.map((todo) => (
          <li key={todo.id}>
            <div className="">
              <p className={todo.isCompleted ? 'line-through text-red-500' : ''}>{todo.content}</p>
              <p>Due Date: {todo.dueDate}</p>
              <p>Status: {todo.isCompleted === true ? '完了' : '未完了'}</p>
              {/* <input
                type="checkbox"
                checked={isCompleted}
                onChange={(e) => setIsCompleted(e.target.checked)}
              /> */}
            </div>

            <button
              className="bg-amber-300 px-4 py-2 text-2xl font-bold"
              onClick={() => handleEditClick(todo)}
            >
              Edit
            </button>
            {editId === todo.id && (
              <TodoUpdateForm
                editId={editId}
                content={content}
                isCompleted={isCompleted}
                dueDate={dueDate}
                setEditId={setEditId}
                setContent={setContent}
                setIsCompleted={setIsCompleted}
                setDueDate={setDueDate}
              />
            )}
            <button
              className="bg-red-500 px-4 py-2 text-2xl font-bold"
              onClick={() => handleDeleteClick(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
