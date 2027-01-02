import { TodosIndex } from './components/todo/todosIndex';
import { Toaster } from './components/ui/sonner';
import { TodoDialog } from './components/todo/todoDialog';

export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <TodoDialog />
      <TodosIndex />
    </>
  );
}
