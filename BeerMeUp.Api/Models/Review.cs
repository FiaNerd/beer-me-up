namespace BeerMeUp.Api.Models;

public class Review
{
    public int RatingId { get; set; }
    public string UserName { get; set; } = "";
    public int Score { get; set; }
    public string? Comment { get; set; }
    public DateTime CreatedAt { get; set; }
}
