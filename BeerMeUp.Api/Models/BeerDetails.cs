using System;

namespace BeerMeUp.Api.Models;

public class BeerDetails : BeerOverview
{
    public string Flavours { get; set; } = "";
}
