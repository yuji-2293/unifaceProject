using api.Data;
using Microsoft.EntityFrameworkCore;

// 基幹ファイル
// servicesの登録/ サーバーの構築/ ルーティングの設定/ ミドルウェアの設定/ アプリケーションの起動


var builder = WebApplication.CreateBuilder(args);

// Addにより、サービスをコンテナに登録する（依存性注入の設定）
builder.Services.AddControllers();
// OpenAPIを有効化
builder.Services.AddOpenApi();

// DbContextをサービスとして登録
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// CORSの設定
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(builder => builder
    .AllowAnyMethod()
    .AllowAnyHeader()
    .WithOrigins("http://localhost:5173"));

});

// 上記の設定を元にappを作成
var app = builder.Build();

//  ここまでがbuilderによるサービス登録とアプリケーション構築までの設定
//  以下はミドルウェアの設定とアプリケーションの起動

// 開発環境の場合はOpenAPIを有効化する
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
// CORSを有効化
app.UseCors();

// HTTPSリダイレクトを有効化
app.UseHttpsRedirection();

// 認可を有効化する
app.UseAuthorization();

// HTTPリクエスト用エンドポイントを登録
app.MapControllers();

// サーバーの起動
app.Run();
