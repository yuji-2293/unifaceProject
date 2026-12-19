export type TodoProps = {
  editId: number | null;
  content: string;
  isCompleted: boolean;
  dueDate: string;
  setEditId: (id: number | null) => void;
  setContent: (content: string) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  setDueDate: (dueDate: string) => void;
};
export interface Todo {
  id: number;
  content: string;
  isCompleted: boolean;
  dueDate: string;
}

// API レスポンスの型定義
export type TodoResponse = Todo[];

// API リクエストの型定義
export interface TodoParams {
  content: string;
  dueDate: string;
}

// API 更新リクエストの型定義
export interface TodoUpdateParams {
  content?: string;
  isCompleted?: boolean;
  dueDate?: string;
}

// 更新レスポンスの型定義
export type TodoUpdateResponse = Todo;

// API 削除リクエストの型定義
export interface TodoDeleteParams {
  id: number;
}
