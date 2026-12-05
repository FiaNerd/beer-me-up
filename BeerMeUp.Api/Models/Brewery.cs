using System;

namespace BeerMeUp.Api.Models;

public class Brewery
{
    public int BreweryId { get; set; }
    public string BreweryName { get; set; } = "";
    public string BreweryCountry { get; set; } = "";
    public int TotalBeers { get; set; }
}
