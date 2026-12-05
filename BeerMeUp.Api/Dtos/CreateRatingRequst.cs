using System;

namespace BeerMeUp.Api.Dtos;

public class CreateRatingRequst
{
    public int UserId { get; set; }
    public int BeerId { get; set; }
    public int Score { get; set; }
    public string? Comment { get; set; }
}
