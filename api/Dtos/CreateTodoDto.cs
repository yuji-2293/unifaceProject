using System.ComponentModel.DataAnnotations;

namespace api.Dtos;
// リクエスト、レスポンスに対して使用されるDTOクラス
public class CreateTodoDto
{
    [Required]
    [MaxLength(100)]
    public string Content { get; set; } = string.Empty;
    public bool IsCompleted { get; set; } = false;
    [Required]
    public DateOnly? DueDate { get; set; }

}

public class UpdateTodoDto
{
    [Required]
    [MaxLength(100)]
    public string Content { get; set; } = string.Empty;
    [Required]
    public bool? IsCompleted { get; set; }
    [Required]
    public DateOnly? DueDate { get; set; }
}

public class FilterTodoDto
{
    public bool? IsCompleted { get; set; }
}
