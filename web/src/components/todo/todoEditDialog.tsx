import { TodoUpdateForm } from './todoUpdateForm';
import { type TodoProps } from '../../types/todoType';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';

export const TodoEditDialog = ({
  editDialogOpen,
  setEditDialogOpen,
  editId,
  content,
  isCompleted,
  dueDate,
  setEditId,
  setContent,
  setIsCompleted,
  setDueDate,
}: TodoProps) => {
  return (
    <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen} disablePointerDismissal>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>タスクを編集</DialogTitle>
          <DialogDescription>タスクの内容を編集してください。</DialogDescription>
        </DialogHeader>
        <TodoUpdateForm
          editId={editId}
          content={content}
          isCompleted={isCompleted}
          dueDate={dueDate}
          editDialogOpen={editDialogOpen}
          setEditId={setEditId}
          setContent={setContent}
          setIsCompleted={setIsCompleted}
          setDueDate={setDueDate}
          setEditDialogOpen={setEditDialogOpen}
        />
      </DialogContent>
    </Dialog>
  );
};
