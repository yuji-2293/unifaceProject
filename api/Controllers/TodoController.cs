using Microsoft.AspNetCore.Mvc;
using api.Data;
using Microsoft.EntityFrameworkCore;
using api.Dtos;
using api.Entities;

namespace api.Controllers;
[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{
  // _contextはAppDbContextのインスタンスを保持するフィールド
  // これにより、コントローラー内でデータベース操作が可能になる
  private readonly AppDbContext _context;

  // コンストラクタでAppDbContextを注入して初期化する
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
  // CreateTodoアクションは、新しいTodoを作成するためのエンドポイント
  // リクエストボディからCreateTodoDtoを受け取り、データベースに保存する「Create」という名前のメソッド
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
