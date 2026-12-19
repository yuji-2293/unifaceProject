import { TodosIndex } from './components/todosIndex';
import { TodosForm } from './components/todosForm';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <TodosForm />
      <TodosIndex />
    </>
  );
}
