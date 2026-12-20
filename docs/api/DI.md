<!-- 依存性注入(Dependency Injection)についてまとめる -->
# 依存性注入(Dependency Injection)
依存性注入は、クラスが依存するオブジェクトを外部から注入する設計パターンである。
ASP.NET Coreでは、サービスコンテナを使用して依存性注入を行うことができる。
サービスコンテナに登録されたサービスは、コントローラーや他のサービスのコンストラクタに注入される。

- DIコンテナ: 依存性注入を管理するコンテナ。サービスの登録や解決を行う。
- サービス: DIコンテナに登録されるオブジェクト。依存性注入の対象となる。
- ライフサイクル: サービスの生成や破棄のタイミングを示す概念。Transient、Scoped、Singletonの3種類がある。
- Controller: DIコンテナからサービスを注入されるクラス。通常はHTTPリクエストを処理する。
- DbContext: データベースとのやり取りを行うクラス。通常はサービスとしてDIコンテナに登録される。
- Program.cs: アプリケーションのエントリーポイントとなるクラス。通常はサービスの登録やミドルウェアの設定を行う。

## エントリーポイント内でのDbContext設定

- ASP.NET Coreでは、`Program.cs`がアプリケーションのエントリーポイントとなるが、DbContextの設定やサービスの登録はここで行うのが一般的である。これにより、アプリケーションの起動処理とデータベースアクセスの設定が分離され、コードの可読性と保守性が向上する。
- `AddDbContext`を使用してDbContextを登録することで、HTTPリクエストごとに1つのインスタンスが作成され、ライフサイクル管理が自動的に行われる。
> program.csでDbContextを登録することで、ControllerにDIコンテナからDbContextが注入されるようになる。
> これにより、Controller内で`AppDbContext`を直接生成する必要がなくなり、責務を分離でき、テストや保守が容易になる。
> インスタンス生成元がDIコンテナに移ることで、ControllerはDbContextの生成方法を意識せずに利用できるようになる。

## サービス登録の方法と3つのライフサイクル

ASP.NET Coreでは、サービスをサービスコンテナに登録する際に、ライフサイクルを指定することができる。
ライフサイクルには、以下の3つがある。

- `Transient` = サービスが要求されるたびに新しいインスタンスが作成される。
- `Scoped` = HTTPリクエストごとに1つのインスタンスが作成される。
- `Singleton` = アプリケーション全体で1つのインスタンスが共有される。

サービスの登録は、通常`Program.cs`の`ConfigureServices`メソッド内で行われる。
例えば、以下のようにサービスを登録することができる。

```csharp
builder.Services.AddTransient<IMyService, MyService>();
builder.Services.AddScoped<IMyService, MyService>();
builder.Services.AddSingleton<IMyService, MyService>();
```

# 実際の使用例



```csharp
private readonly AppDbContext _context;

public TodosController(AppDbContext context)
{
    _context = context;
}
```
ここでは、`TodosController`に`AppDbContext`が依存性注入されていることを示している。
コンストラクタで、`AppDbContext`のインスタンスが受け取られ、プライベートフィールドに格納されている。これにより、コントローラー内のアクションメソッドで`_context`を使用してデータベース操作が行えるようになる。
また、DIを使用することで、テスト時にモックの`AppDbContext`を注入することも容易になり、単体テストの実施がしやすくなる。
ここで、登場する`AppDbContext`は、`Program.cs`の下記コードでサービスとして登録されているため、DIコンテナから注入されることになる。
そうして、生成されて注入された`AppDbContext`のインスタンスが、コントローラー内で利用可能になる。これにより、コントローラーはデータベースアクセスの詳細を意識せずに、必要なメソッドを使い、データベース操作を行うことができる。

```csharp
// DbContextをサービスとして登録
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
```
