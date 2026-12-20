export interface TodoFormValidation {
  content?: string;
  dueDate?: string;
}

export const todoFormValidation = (content: string, dueDate: string): TodoFormValidation => {
  const errors: TodoFormValidation = {};

  if (!content.trim()) {
    errors.content = '登録内容は必須です。';
  } else if (content.length > 100) {
    errors.content = '登録内容は100文字以内で入力してください。';
  }

  if (!dueDate.trim()) {
    errors.dueDate = 'dueDate は必須です。';
  } else if (isNaN(new Date(dueDate).getTime())) {
    errors.dueDate = 'dueDate は有効な日付を入力してください。';
  }

  return errors;
};
