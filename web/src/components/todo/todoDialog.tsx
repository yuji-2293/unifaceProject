import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';
import { useState } from 'react';
import { TodosForm } from './todosForm';

export const TodoDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen} disablePointerDismissal>
      <DialogTrigger>
        <button className="bg-purple-400 text-white text-xl font-bold px-4 py-2 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <span className="mr-2 text-xl">+</span>新規作成
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90%] sm:max-w-xl overflow-hidden">
        <DialogHeader>
          <DialogTitle>タスクの新規登録</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          <div className="dialog-scroll px-1 flex flex-col space-y-4 overflow-y-scroll">
            <TodosForm setIsOpen={setIsOpen} />
          </div>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
};
