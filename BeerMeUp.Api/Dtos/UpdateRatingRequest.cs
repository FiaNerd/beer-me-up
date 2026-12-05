namespace BeerMeUp.Api.Dtos;

public class UpdateRatingRequest
{
    public int UserId { get; set; }
    public int Score { get; set; }
    public string? Comment { get; set; }
}
