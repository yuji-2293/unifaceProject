<!-- 依存性注入(Dependency Injection)についてまとめる -->
# 依存性注入(Dependency Injection)
依存性注入は、クラスが依存するオブジェクトを外部から注入する設計パターンである。
ASP.NET Coreでは、サービスコンテナを使用して依存性注入を行うことができる。
サービスコンテナに登録されたサービスは、コントローラーや他のサービスのコンストラクタに注入される。

## サービス登録の方法、3つのライフサイクル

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
