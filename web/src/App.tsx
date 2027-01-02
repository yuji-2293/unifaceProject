import { Toaster } from './components/ui/sonner';
import { TodoTable } from './components/todo/todoTable';

export default function App() {
  return (
    <div className="app-container min-h-svh bg-muted/30 space-y-4 text-foreground">
      <Toaster position="top-right" richColors />
      <TodoTable />
    </div>
  );
}
