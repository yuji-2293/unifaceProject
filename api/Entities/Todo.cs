using System.ComponentModel.DataAnnotations;

namespace api.Entities;
// DBに永続化するデータを表すクラス
public class Todo
{
    public int Id { get; set; }
    [MaxLength(100)]
    public string Content { get; set; } = string.Empty;
    public bool IsCompleted { get; set; } = false;
    public DateOnly DueDate { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
