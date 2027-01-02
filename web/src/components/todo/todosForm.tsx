import { useCreate } from '../../hooks/useCreate';
import { type TodoParams } from '../../types/todoType';
import { useState } from 'react';
import { toast } from 'sonner';
import { todoFormValidation, type TodoFormValidation } from '../../validations/todoFormValidation';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { getTodayJST } from '../../utils/date';
export const TodosForm = ({
  setIsOpen,
}: {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { isPending, mutate } = useCreate();
  const [content, setContent] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [dueDate, setDueDate] = useState(getTodayJST);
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
        setIsOpen(false);
      },
      onError: () => {
        toast.error('Todo 作成失敗');
      },
    });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setValidationErrors((prev) => ({ ...prev, content: undefined }));
  };

  const handleDueDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDueDate(e.target.value);
    setValidationErrors((prev) => ({ ...prev, dueDate: undefined }));
  };

  const contentInvalid = Boolean(validationErrors.content);
  const dueDateInvalid = Boolean(validationErrors.dueDate);

  const handleCancel = () => {
    setContent('');
    setDueDate(getTodayJST());
    setIsCompleted(false);
    setValidationErrors({});
  };
  return (
    <div className="todos-form-container border p-2 rounded-xl shadow-lg">
      {isPending && <p>Loading...</p>}
      <div className="todo-textarea m-2">
        <div className="flex items-center space-x-1 mb-2">
          <Label htmlFor="content">タスク内容:</Label>
          <span className=" inline-block bg-red-300 text-red-600 text-xs rounded-2xl p-0.5">
            必須
          </span>
        </div>
        {validationErrors.content && (
          <p className="text-xl text-red-500">{validationErrors.content}</p>
        )}
        <Textarea
          id="content"
          value={content}
          placeholder="タスクの内容を入力してください"
          onChange={handleContentChange}
          className={` ${contentInvalid ? 'border-gray-500 focus-visible:ring-red-500' : ''} active:outline-none`}
        />
        <div className="flex justify-end mt-1">
          <p
            className={
              (content.length > 100 ? 'text-red-500 line-through' : 'text-gray-500') +
              ' inline-block text-sm'
            }
          >
            文字数: {content.length} / 100
          </p>
        </div>
      </div>
      <div className="todo-due-date m-2">
        <div className="flex items-center space-x-1 mb-2">
          <Label htmlFor="dueDate">予定日:</Label>
          <span className=" inline-block bg-red-300 text-red-600 text-xs rounded-2xl p-0.5">
            必須
          </span>
        </div>
        {validationErrors.dueDate && (
          <p className="text-xl text-red-500">{validationErrors.dueDate}</p>
        )}
        <Input
          id="dueDate"
          className={` ${dueDateInvalid ? 'border-gray-500 focus-visible:ring-red-500' : ''} active:outline-none p-4`}
          type="date"
          value={dueDate}
          onChange={handleDueDateChange}
        />
      </div>
      <div className="todo-isCompleted m-2 border-b-2 border-gray-200">
        <div className="flex flex-col space-x-1 mb-2">
          <div className="flex items-center space-x-1 mb-2">
            <Label htmlFor="isCompleted">完了状態:</Label>
            <span className=" inline-block bg-red-300 text-red-600 text-xs rounded-2xl p-0.5">
              必須
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="isCompleted"
              checked={isCompleted}
              onCheckedChange={(checked) => setIsCompleted(checked as boolean)}
            />
            {isCompleted ? (
              <p className="text-sm font-bold">
                このタスクを<span className="text-base font-bold underline">完了済み</span>
                として登録する
              </p>
            ) : (
              <p className="text-sm font-bold">
                このタスクを<span className="text-base font-bold underline">未完了</span>
                として登録する
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-1">
        <Button
          onClick={handleCancel}
          className="bg-gray-300 text-gray-700 rounded-xl shadow-2xl p-2"
        >
          キャンセル
        </Button>
        <Button
          onClick={handleCreateTodo}
          className="bg-black text-white rounded-xl shadow-2xl p-2"
          disabled={isPending}
        >
          タスクを作成
        </Button>
      </div>
    </div>
  );
};
