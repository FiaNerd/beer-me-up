using BeerMeUp.Api.Dtos;
using BeerMeUp.Api.Repositories;
using MySqlConnector;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Database connection (reads "BeerMeUpDB" from appsettings.Development.json)
builder.Services.AddMySqlDataSource(builder.Configuration.GetConnectionString("BeerMeUpDB")!);

// Repositories
builder.Services.AddScoped<FlavourRepository>();
builder.Services.AddScoped<BeerRepository>();
builder.Services.AddScoped<RatingRepository>();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Temporary test endpoint 
// TODO: Move to a controller if needed 
// TODO: Add proper error handling
app.MapGet("/flavours", async (FlavourRepository repo) =>
    Results.Ok(await repo.GetAllAsync()));

// GET /beers?search=mango&page=1&pageSize=10
app.MapGet("/beers", async (BeerRepository repo, string? search, int page = 1, int pageSize = 10) =>
{
    if (page < 1 || pageSize < 1 || pageSize > 50)
        return Results.BadRequest("page must be at least 1, and pageSize must be between 1 and 50.");

    var beers = string.IsNullOrWhiteSpace(search)
        ? await repo.GetAllAsync(page, pageSize)
        : await repo.SearchAsync(search, page, pageSize);

    return Results.Ok(beers);
});

// GET /beers/21
app.MapGet("/beers/{id:int}", async (BeerRepository repo, int id) =>
{
    var beer = await repo.GetByIdAsync(id);
    return beer is null ? Results.NotFound() : Results.Ok(beer);
});

// GET /beers/21/reviews?page=1&pageSize=5
app.MapGet("/beers/{id:int}/reviews", async (RatingRepository repo, int id, int page = 1, int pageSize = 5) =>
{
    if (page < 1 || pageSize < 1 || pageSize > 50)
        return Results.BadRequest("page must be at least 1, and pageSize must be between 1 and 50.");

    return Results.Ok(await repo.GetByBeerIdAsync(id, page, pageSize));
});

// POST /ratings
app.MapPost("/ratings", async (RatingRepository repo, CreateRatingRequest request) =>
{
    if (request.Score < 1 || request.Score > 5)
        return Results.BadRequest("score must be between 1 and 5.");

    if (request.Comment is not null && request.Comment.Length > 500)
        return Results.BadRequest("comment can be at most 500 characters.");

    try
    {
        var newId = await repo.CreateAsync(request);
        return Results.Created($"/ratings/{newId}", new { ratingId = newId });
    }
    catch (MySqlException ex) when (ex.ErrorCode == MySqlErrorCode.DuplicateKeyEntry)
    {
        return Results.Conflict("This user has already rated this beer.");
    }
    catch (MySqlException ex) when (ex.ErrorCode == MySqlErrorCode.NoReferencedRow2)
    {
        return Results.NotFound("User or beer does not exist.");
    }
});

// PUT /ratings/55
app.MapPut("/ratings/{id:int}", async (RatingRepository repo, int id, UpdateRatingRequest request) =>
{
    if (request.Score < 1 || request.Score > 5)
        return Results.BadRequest("score must be between 1 and 5.");

    if (request.Comment is not null && request.Comment.Length > 500)
        return Results.BadRequest("comment can be at most 500 characters.");

    var updated = await repo.UpdateAsync(id, request);
    return updated
        ? Results.NoContent()
        : Results.NotFound("Rating not found, or it belongs to another user.");
});


app.Run();