using System.ComponentModel.DataAnnotations;

namespace api.Dtos;

public class CreateTodoDto
{
  [Required]
  [MaxLength(100)]
  public string Content { get; set; } = string.Empty;
  public bool IsCompleted { get; set; } = false;
  [Required]
  public DateOnly? DueDate { get; set; }

}
