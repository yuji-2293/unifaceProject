export type TodoProps = {
  editId: number | null;
  content: string;
  isCompleted: boolean;
  dueDate: string;
  setEditId: (id: number | null) => void;
  setContent: (content: string) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  setDueDate: (dueDate: string) => void;
  editDialogOpen: boolean;
  setEditDialogOpen: (open: boolean) => void;
};
export interface Todo {
  id: number;
  content: string;
  isCompleted: boolean;
  dueDate: string;
}

// API GETレスポンスの型定義
export type TodoResponse = Todo[];

// API POSTリクエストの型定義
export interface TodoParams {
  content: string;
  dueDate: string;
  isCompleted: boolean;
}

// API POSTレスポンスの型定義
export type TodoCreateResponse = Todo;

// API PUTリクエストの型定義
export interface TodoUpdateParams {
  content: string;
  isCompleted: boolean;
  dueDate: string;
}

// API DELETEリクエストの型定義
export interface TodoDeleteParams {
  id: number;
}

// フィルター条件の型定義
export type TodoFilter = undefined | true | false;

// フィルターリクエストの型定義
export interface TodoFilterParams {
  isCompleted: TodoFilter;
}

// タブの選択値の型定義
export type TodoSelectFilter = 'undefined' | 'true' | 'false';

export type FilterProps = {
  setFilter: (filter: TodoSelectFilter) => void;
};
