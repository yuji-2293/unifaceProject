<!-- TodoControllerでのAPI契約 -->

# GET: api/todos

このエンドポイントは、すべてのTodoアイテムを取得します。

- メソッド: GET
- URL: /api/todos
- レスポンス: 200 OK
  - ボディ: Todoアイテムのリスト

# POST: api/todos

このエンドポイントは、新しいTodoデータを作成します。

- メソッド: POST
- URL: /api/todos
- リクエストボディ: CreateTodoDto
- レスポンス: 201 Created
  - ボディ: 作成されたTodoアイテム

# GET: api/todos/{id}

このエンドポイントは、指定されたIDのTodoアイテムを取得します。

- メソッド: GET
- URL: /api/todos/{id}
- レスポンス: 200 OK
  - ボディ: Todoアイテム
- レスポンス: 404 Not Found
  - ボディ: "Not Found"
