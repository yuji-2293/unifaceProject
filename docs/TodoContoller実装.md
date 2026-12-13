# TodoControllerの実装

## 実装概要

- 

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
