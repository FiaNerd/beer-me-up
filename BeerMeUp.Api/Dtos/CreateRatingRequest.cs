namespace BeerMeUp.Api.Dtos;

public class CreateRatingRequest
{
    public int UserId { get; set; }
    public int BeerId { get; set; }
    public int Score { get; set; }
    public string? Comment { get; set; }
}
