<!-- DB接続、migration -->
# DB接続

## 接続方法
## PostgreSQLを使用する

### 環境構築パッケージのインストール

PostgreSQLを使用する場合、以下のNuGetパッケージをインストールする必要がある。

- `dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL` = PostgreSQL用のEF Coreプロバイダー
- `dotnet add package Microsoft.EntityFrameworkCore.Design` = EF Coreのマイグレーションやデザインタイム機能用
- `dotnet tool install --global dotnet-ef` = EF Coreのコマンドラインツール

## PostgreSQLの起動確認

PostgreSQLが正しく起動しているか確認するには、以下のコマンドを使用する。

```bash
psql --version // PostgreSQLのバージョン確認
pq_isready // PostgreSQLの接続確認
brew services list // HomebrewでのPostgreSQLの起動確認
```

上記コマンドでPostgreSQLに接続できれば、起動は成功している。

## データベースの作成

PostgreSQLでデータベースを作成するには、以下のコマンドを使用する。

```bash
createdb mydatabase // mydatabaseという名前のデータベースを作成する

psql -h localhost -p 5432 -U postgres -d mydatabase // mydatabaseという名前のデータベースに接続する
```
上記コマンドでデータベースが作成される。
上記コマンドで`postgres`というユーザー名で`mydatabase`という名前のデータベースに接続される。

接続状態の確認方法

```bash
psql -h localhost -p 5432 -U postgres -d mydatabase
接続成功のメッセージが表示される
後、`\conninfo`コマンドを実行すると、現在の接続情報が表示される。
```

## 接続情報の保存

### 接続文字列

```bash
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=mydatabase;Username=postgres;Password=yourpassword"
```
上記の保存情報
- host = 接続するPostgreSQLサーバーのホスト名（例: localhost）
- port = 接続するPostgreSQLサーバーのポート番号（例: 5432）
- database = 接続するデータベース名（例: mydatabase）
- username = 接続するユーザー名（例: postgres）
- password = 接続するパスワード（例: yourpassword）

上記の情報は、`dotnet user-secrets`コマンドで設定した接続文字列に対応している。

## エントリーポイントでの設定
アプリケーションのエントリーポイント（通常は`Program.cs`）で、接続文字列を使用してDbContextを設定する。

```csharp
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

→ builder.Services.AddDbContext<MyDbContext>(options =>
    options.UseNpgsql(connectionString));

var app = builder.Build();

app.Run();
```

## マイグレーションの実行(C#アプリで定義したデータモデルをDBに反映する操作)

### 前準備
- エンティティファイルを作成しておく必要がある（例: `MyEntity.cs`）。
- DbContextクラスを作成しておく必要がある、さらにエンティティをDbContextに登録しておく必要がある（例: `MyDbContext.cs`）。
- `Program.cs`でDbContextを正しく設定しておく必要がある。
- `dotnet-ef`ツールがインストールされている必要がある。
- 上記までのDB作成~接続情報の保存、エントリーポイントでの設定などの準備が整っている必要がある。

EF Coreを使用してデータベースのマイグレーションを実行するには、以下のコマンドを使用する。

```bash
dotnet ef migrations add InitialCreate // 初回のマイグレーションを作成
  → /migrationsディレクトリにマイグレーションファイルが作成される
dotnet ef database update // データベースを最新のマイグレーションに更新
```

## マイグレーションの確認

マイグレーションが正しく適用されているか確認するには、以下のコマンドを使用する。

```bash
dotnet ef migrations list // 作成されたマイグレーションの一覧を表示

psql -d mydatabase // データベースに接続して確認する
\dt // テーブル一覧を表示してマイグレーションが反映されているか確認する
\d+ // テーブルの詳細情報を表示してマイグレーションが反映されているか確認する
```
