using Microsoft.AspNetCore.Mvc;

namespace api.Controllers;
[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{

  [HttpGet(Name = "GetTodos")]
  public IActionResult Get()
  {
    return Ok("擬似レスポンスを返す");
  }
}
