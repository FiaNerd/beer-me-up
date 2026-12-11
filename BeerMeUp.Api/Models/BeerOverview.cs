namespace BeerMeUp.Api.Models;

public class BeerOverview
{
    public int BeerId { get; set; }
    public string BeerName { get; set; } = "";
    public string Sort { get; set; } = "";
    public decimal Abv { get; set; }
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
    public int BreweryId { get; set; }
    public string BreweryName { get; set; } = "";
    public string Country { get; set; } = "";
    public decimal? AverageStars { get; set; }
    public long TotalRatings { get; set; }
    public long TotalReviews { get; set; }
}