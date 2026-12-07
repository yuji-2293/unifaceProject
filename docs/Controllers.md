<!-- HTTPリクエスト用エンドポイントを登録するコントローラーについてまとめる -->

# コントローラーとは
コントローラーは、HTTPリクエストを受け取り、適切な処理を行った後にHTTPレスポンスを返す役割を持つクラスのこと。
Webアプリケーションにおいて、ユーザーからのリクエストを処理する役割を持つ。

## 2つの仕組み
1. Attribute (属性)
   - コントローラーやアクションメソッドに付与することで、HTTPリクエストのルーティング情報を指定する仕組み。
   - [Route]属性や[HttpGet]属性などがあり、ルーティング情報を指定する際に使用される。
   - [] を使って、クラスやメソッドなどにメタデータを付与できる
     - 種類
       - [ApiController] = コントローラーがAPI用であることを示す属性
       - [Route] = ルーティング情報を指定する属性
       - [HttpGet] = HTTP GETリクエストに対応するアクションメソッドを指定する属性
       - [HttpPost] = HTTP POSTリクエストに対応するアクションメソッドを指定する属性
       - [HttpPut] = HTTP PUTリクエストに対応するアクションメソッドを指定する属性
       - [HttpDelete]
2. ControllerBase
  - コントローラーの基本(基底)クラスであり、HTTPレスポンスを返すための便利なメソッドを提供する。
  - 作成したControllerに継承して使用することで、HTTPレスポンスを簡単に返すことができる。
  　- Ok = HTTP 200 OKレスポンスを返すメソッド
  　- BadRequest = HTTP 400 Bad Requestレスポンスを返すメソッド
  　- NotFound = HTTP 404 Not Foundレスポンスを返すメソッド
  　- Created = HTTP 201 Createdレスポンスを返すメソッド
  　- NoContent = HTTP 204 No Contentレスポンスを返すメソッド
  　- CreatedAt = HTTP 201 Createdレスポンスを返し、Locationヘッダーに指定したURLを設定するメソッド
  　- Forbid = HTTP 403 Forbiddenレスポンスを返すメソッド
  　- Unauthorized = HTTP 401 Unauthorizedレスポンスを返すメソッド

## Actionの戻り値

アクションメソッドの戻り値は、HTTPレスポンスを表す`IActionResult`や、特定のデータ型を返すことができる。
- `IActionResult` = HTTPレスポンスを柔軟に返すための戻り値の型が使用できる。
  - IActionResultは、HTTPレスポンスを柔軟に返すことができるinterface。
- `ActionResult<T>` = 型付きのHTTPレスポンスを返すことができる。`T`型のデータを返す場合に使用される。
- `T` = 直接データを返す場合に使用される。ASP.NET Coreは自動的にHTTP 200 OKレスポンスとして返す。
