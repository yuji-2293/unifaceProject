import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';

import { TodosForm } from './todosForm';

export const TodoDialog = () => {
  return (
    <Dialog disablePointerDismissal>
      <DialogTrigger>
        <button className="bg-blue-400 text-white px-4 py-2 rounded-2xl shadow-lg">
          <span className="mr-2 text-2xl font-bold">+</span>新規作成
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90%] sm:max-w-xl overflow-hidden">
        <DialogHeader>
          <DialogTitle>タスクの新規登録</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          <div className="dialog-scroll px-1 flex flex-col space-y-4 overflow-y-scroll">
            <TodosForm />
          </div>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
};
