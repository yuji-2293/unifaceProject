<!-- Entity Framework Coreについてまとめる -->
# Entity Framework Core
Entity Framework Core (EF Core) は、.NET向けのオブジェクト関係マッピング(ORM)フレームワークである。
データベースの操作を、C#のオブジェクトを通じて行うことができる。

## 特徴
- LINQを使用してデータベースクエリを記述できる。
- データベースのスキーマをC#のクラスとして定義できる。
- マイグレーション機能により、データベースのスキーマ変更を管理できる。
- 複数のデータベースプロバイダーをサポートしている。
  
## PostgreSQLを使用する

### 環境構築パッケージのインストール

PostgreSQLを使用する場合、以下のNuGetパッケージをインストールする必要がある。

- `dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL` = PostgreSQL用のEF Coreプロバイダー
- `dotnet add package Microsoft.EntityFrameworkCore.Design` = EF Coreのマイグレーションやデザインタイム機能用
- `dotnet tool install --global dotnet-ef` = EF Coreのコマンドラインツール
  

## 手順
1.  Entityクラスを作成する。dbテーブルに対応するC#のクラスを定義する。
2. `DbContext`クラスを作成する。
3. `AppDbContext`クラスを作成し、`DbContext`を継承する。
4. `DbSet<T>`プロパティを定義して、エンティティとデータベーステーブルを対応させる。
5. `Program.cs`または`Startup.cs`で、`DbContext`をサービスとして登録する。
6. マイグレーションを作成してデータベースを更新する。
   - `dotnet ef migrations add InitialCreate`
   - `dotnet ef database update`

## DbContextの作成

`DbContext`クラスは、データベースとのやり取りを行う中心的なクラスである。
`AppDbContext`クラスを作成し、`DbContext`を継承することで、データベース操作を行う。

```csharp
using Microsoft.EntityFrameworkCore;
using api.Entities;

namespace api.Data;

public class AppDbContext : DbContext
{
  public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
  {
  }
  public DbSet<Todo> Todos { get; set; }
}
```

## DbContextの登録

`Program.cs`で、`DbContext`をサービスとして登録する必要がある。
以下は`Program.cs`での例である。
- builder.Services = サービスの窓口
- AddDbContext = DbContextをサービスとして登録するメソッド,型引数に登録するDbContextの型を指定する
- options => = DbContextのオプションを設定するラムダ式, ここではUseNpgsqlでPostgreSQLの接続文字列を指定している
- UseNpgsql = PostgreSQL用の接続文字列を指定するメソッド
- builder.Configuration.GetConnectionString("DefaultConnection") = appsettings.jsonに定義された接続文字列を取得するメソッド
- <AppDbContext> = Data/AppDbContext.csで作成したDbContextクラス

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
```
