using System;

namespace BeerMeUp.Api.Models;

public class Brewery
{
    public int BreweryId { get; set; }
    public string BreweryName { get; set; } = "";
    public string Country { get; set; } = "";
    public long TotalBeers { get; set; }
}
