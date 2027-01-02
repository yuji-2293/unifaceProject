import { TodoDialog } from './todoDialog';
import { TodosIndex } from './todosIndex';

export const TodoTable = () => {
  return (
    <div className="flex flex-col gap-6 mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8 border border-border rounded-xl shadow-2xl">
      <header className="todo-header flex justify-between items-center border-b border-border space-y-2">
        <div className="header-text">
          <h2 className="text-3xl font-bold"> タスク管理テーブル</h2>
          <p className="text-sm text-gray-500">タスクの登録・進捗管理を行います</p>
        </div>
        <div className="header-actions">
          <TodoDialog />
        </div>
      </header>
      <div className="todo-content">
        <TodosIndex />
      </div>
    </div>
  );
};
