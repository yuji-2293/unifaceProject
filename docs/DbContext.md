<!-- DbContextの説明 -->
# DbContext

DbContextは、Entity Framework Core(アプリサイド)とデータベースとのやり取りを管理するクラスである。
データベース接続、エンティティの追跡、CRUD操作の実行などを担当する。
アプリケーションはDbContextを通じてデータベースにアクセスし、Entityクラスを操作する。

- DbContextOptions: DB接続などの設定を保持するオブジェクト。DbContextのコンストラクタに渡される。
- base(options) : DbContextのコンストラクタでDbContextOptionsを親クラスに渡す
- DbSet<TEntity(=Todo)>: エンティティの集合を表すプロパティ。CRUD操作の対象となる。
- エンティティとは、データベースのテーブルに対応するクラスであり、データの構造や制約を表す。
