<!-- EF Coreが提供するメソッド -->

## 主なメソッド

- `Add` / `AddAsync` : エンティティを追加する
- `Find` / `FindAsync` : プライマリキーでエンティティを検索する
- `ToList` / `ToListAsync` : クエリ
- `Remove` / `RemoveAsync` : エンティティを削除する
- `FirstOrDefault` / `FirstOrDefaultAsync` : 条件に一致する最初のエンティティを取得する
- `SingleOrDefault` / `SingleOrDefaultAsync` : 条件に一致する単一のエンティティを取得する
- `Any` / `AnyAsync` : 条件に一致するエンティティが存在するかを確認する
- `Count` / `CountAsync` : 条件に一致するエンティティの数を取得する
- `Where` / `WhereAsync` : 条件に一致するエンティティを取得する
- `OrderBy` / `OrderByAsync` : クエリ結果を指定したプロパティで昇順に並べ替える
- `OrderByDescending` / `OrderByDescendingAsync` : クエリ結果を指定したプロパティで降順に並べ替える
- `ThenBy` / `ThenByAsync` : クエリ結果を指定したプロパティで昇順に並べ替える（`OrderBy` の後に使用）
- `ThenByDescending` / `ThenByDescendingAsync` : クエリ結果を指定したプロパティで降順に並べ替える（`OrderBy` の後に使用）
- `AsQueryable` : クエリを構築するための基礎となる IQueryable を取得する

- `Add` / `AddAsync` / `Remove` / `RemoveAsync` : エンティティを追加または削除する
->これら、エンティティの追加や削除を行った場合は、`SaveChanges` / `SaveChangesAsync` を呼び出すことで、変更がデータベースに反映される
- `SaveChanges` / `SaveChangesAsync` : データベースに変更を保存する

- `Update` : エンティティを更新する
  - ただし、FindAsync(id)で取得した時点で、変更追跡対象となるため、プロパティを変更するだけで更新が反映される
  - そのため、`Update`メソッドを明示的に呼び出す必要はない場合が多く、`SaveChanges` / `SaveChangesAsync` を呼び出すことで、変更がデータベースに反映される
