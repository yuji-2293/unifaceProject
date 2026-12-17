using api.Data;
using api.Dtos;
using api.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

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
    public async Task<IActionResult> Get([FromQuery] FilterTodoDto filterTodoDto)
    {
        var query = _context.Todos.AsQueryable();
        if (filterTodoDto.IsCompleted.HasValue)
        {
            query = query.Where(t => t.IsCompleted == filterTodoDto.IsCompleted);
        }

        var todos = await query.ToListAsync();
        return Ok(todos);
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
        //  Entityファイルで定義した Todo エンティティの DbSet に新しい Todo オブジェクトを追加する
        _context.Todos.Add(todo);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = todo.Id }, todo);
    }
    // GET: api/todos/{id}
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

    // PUT: api/todos/{id}
    [HttpPut("{id}", Name = "UpdateTodo")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateTodoDto updateTodoDto)
    {
        var todo = await _context.Todos.FindAsync(id);
        if (todo == null)
        {
            return NotFound("Not Found");
        }

        todo.Content = updateTodoDto.Content;
        todo.IsCompleted = updateTodoDto.IsCompleted!.Value;
        todo.DueDate = updateTodoDto.DueDate!.Value;
        todo.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/todos/{id}
    [HttpDelete("{id}", Name = "DeleteTodo")]
    public async Task<IActionResult> Delete(int id)
    {
        var todo = await _context.Todos.FindAsync(id);
        if (todo == null)
        {
            return NotFound("Not Found");
        }
        _context.Todos.Remove(todo);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
