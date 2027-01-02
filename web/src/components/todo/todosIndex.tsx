import { useTodos } from '../../hooks/useTodos';
import { useDelete } from '../../hooks/useDelete';
import { type Todo } from '../../types/todoType';
import { TodoEditDialog } from './todoEditDialog';
import { useState } from 'react';
import { toast } from 'sonner';
import { getTodayJST } from '../../utils/date';
import { TodoFilter } from './todoFilter';
import type { TodoSelectFilter } from '../../types/todoType';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-regular-svg-icons';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

type TodoEditProps = Pick<Todo, 'id' | 'content' | 'isCompleted' | 'dueDate'>;

export const TodosIndex = () => {
  const { mutate } = useDelete();
  const [editId, setEditId] = useState<number | null>(null);
  const [content, setContent] = useState<string>('');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [dueDate, setDueDate] = useState<string>(getTodayJST);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [filter, setFilter] = useState<TodoSelectFilter>('undefined');
  const { todos, isLoading } = useTodos({
    isCompleted: filter === 'undefined' ? undefined : filter === 'true',
  });

  const handleEditClick = (todo: TodoEditProps) => {
    setEditId(todo.id);
    setContent(todo.content);
    setIsCompleted(todo.isCompleted);
    setDueDate(todo.dueDate);
    setEditDialogOpen(true);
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

      <div className="todo-filter-action count-button">
        <div className="flex items-center justify-between gap-4">
          {/* Filter用componentにset関数を渡して、フィルター状態を受け取る */}
          <TodoFilter setFilter={setFilter} />
          <p
            className={`${sortedTodos.length === 0 ? 'text-red-500 text-base decoration-double decoration-red-500' : ''} text-lg font-bold underline decoration-2`}
          >
            {sortedTodos.length} 件
          </p>
        </div>{' '}
        {sortedTodos.length === 0 ? (
          <div className="text-center py-4">
            <p>表示できるデータがありません。</p>
          </div>
        ) : null}
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-gray-400 text-sm text-left font-bold">状態</TableHead>
            <TableHead className="text-gray-400 text-sm text-left font-bold">タスク内容</TableHead>
            <TableHead className="text-gray-400 text-sm text-left font-bold">期限</TableHead>
            <TableHead className="text-gray-400 text-sm font-bold text-right">操作</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody className="border-b border-gray-200">
          {sortedTodos.map((todo) => (
            <TableRow key={todo.id}>
              <TableCell className="table-cell-isCompleted max-w-10">
                <div
                  className={`${todo.isCompleted ? 'bg-green-500 shadow-base' : 'bg-gray-200'} flex items-center justify-center rounded-2xl shadow-sm w-full`}
                >
                  <p
                    className={`${todo.isCompleted ? 'text-white font-bold underline text-base' : 'text-sm'} `}
                  >
                    {todo.isCompleted === true ? '完了' : '未完了'}
                  </p>
                </div>
              </TableCell>
              <TableCell className="max-w-[10em]">
                <p
                  className={`${todo.isCompleted ? 'line-through decoration-double ' : ''} text-xl text-gray-700 max-w-[10em] wrap-anywhere`}
                >
                  {todo.content}
                </p>
              </TableCell>
              <TableCell>{todo.dueDate}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    className="text-base font-bold hover:duration-200 hover:tooltip hover:scale-120"
                    title="Edit"
                    onClick={() => handleEditClick(todo)}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} className="text-black" />
                  </button>
                  <button
                    className="text-base font-bold hover:duration-200 hover:tooltip hover:scale-120"
                    title="Delete"
                    onClick={() => handleDeleteClick(todo.id)}
                  >
                    <FontAwesomeIcon icon={faTrash} className="text-red-500" />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TodoEditDialog
        editDialogOpen={editDialogOpen}
        setEditDialogOpen={setEditDialogOpen}
        editId={editId}
        content={content}
        isCompleted={isCompleted}
        dueDate={dueDate}
        setEditId={setEditId}
        setContent={setContent}
        setIsCompleted={setIsCompleted}
        setDueDate={setDueDate}
      />
    </div>
  );
};
