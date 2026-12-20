# TodoControllerの実装

## 実装の流れ
- Entityの定義を行ったファイルをusingディレクティブでインポートする
- DbContextを定義したファイルもusingディレクティブでインポートする
- Dtoを定義したファイルもusingディレクティブでインポートする
- ControllerBaseを継承したクラスを定義する
- TodoControllerのコンストラクタを作成し、DbContextを注入して初期化する
  - _contextフィールドに、注入されたAppDbContextのインスタンスを保持する
- GET: api/todosのエンドポイントを作成し、全てのTodoを取得する
- POST: api/todosのエンドポイントを作成し、新しいTodoを作成する
- GET: api/todos/{id}のエンドポイントを作成し、特定のTodoを取得する
- PUT: api/todos/{id}のエンドポイントを作成し、特定のTodoを更新する
- DELETE: api/todos/{id}のエンドポイントを作成し、特定のTodoを削除する

### POST: api/todos の流れ
- DBと連携するために非同期メソッドを使用する
- リクエストボディ属性([FromBody])を使用して、リクエストのJSONデータをCreateTodoDtoにバインドする
- var todo = new Todo により、CreateTodoDtoから取得したデータを元に新しいTodoオブジェクトを作成する
  - Todoオブジェクトに各エンティティの値を設定する
- _context.Todos.Add(todo) により、作成したTodoオブジェクトをデータベースに追加するため、追跡対象に追加する
- await _context.SaveChangesAsync() により、データベースに変更を保存する


```csharp
namespace api.Controllers;
[ApiController] // この属性により、コントローラーがAPIコントローラーとして扱われる
[Route("api/[controller]")] // この属性により、コントローラーのルートが設定される
[controller] // この属性により、コントローラーの名前が設定されるControllerの名前から自動的に取得され
る
→TodoControllerなら"todo"が使用される
: api/todo

public class TodosController : ControllerBase
{
  private readonly AppDbContext _context;
  // /Data/AppDbContext.cs などで定義されているDbContextクラス
  // このフィールドを通じてデータベース操作を行う
  // readonly修飾子により、このフィールドはコンストラクタでのみ初期化可能であり、以降変更できない
  // _contextは、注入されたAppDbContextのインスタンスを保持するフィールドである

  // コンストラクタでAppDbContextを注入して初期化する
  // コンストラクタとは、クラスのインスタンスが生成される際に呼び出される特別なメソッド
  // ここでは、AppDbContextを注入してフィールドを初期化している
  // TodoControllerというクラスのコンストラクタである
  public TodosController(AppDbContext context)
  {
    _context = context;
  }

  // GET: api/todos
  [HttpGet(Name = "GetTodos")]
  public async Task<IActionResult> Get()
  {

    return Ok(await _context.Todos.ToListAsync());
  }
  // POST: api/todos
  [HttpPost(Name = "CreateTodo")]
  public async Task<IActionResult> Create([FromBody] CreateTodoDto createTodoDto)
  {
    var todo = new Todo
    {
      Content = createTodoDto.Content,
      IsCompleted = createTodoDto.IsCompleted,
      DueDate = createTodoDto.DueDate!.Value
    };

    _context.Todos.Add(todo);
    await _context.SaveChangesAsync();

    return CreatedAtAction(nameof(GetById), new { id = todo.Id }, todo);
  }

  [HttpGet("{id}", Name = "GetTodoById")]
  public async Task<IActionResult> GetById(int id)
  {
    var todo = await _context.Todos.FindAsync(id);
    if (todo == null)
    {
      return NotFound("Not Found");
    }
    return Ok(todo);
  }
}


```
