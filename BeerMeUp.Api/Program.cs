using BeerMeUp.Api.Dtos;
using BeerMeUp.Api.Repositories;
using MySqlConnector;

var envPath = Path.Combine(Directory.GetCurrentDirectory(), "..", ".env");
if (File.Exists(envPath))
{
    foreach (var line in File.ReadAllLines(envPath))
    {
        if (string.IsNullOrWhiteSpace(line) || line.TrimStart().StartsWith('#')) continue;
        var parts = line.Split('=', 2);
        if (parts.Length == 2)
            Environment.SetEnvironmentVariable(parts[0].Trim(), parts[1].Trim().Trim('"'));
    }
}


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Database connection (reads "BeerMeUpDB" from .env / configuration)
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

// GET /flavours
app.MapGet("/flavours", async (FlavourRepository repo) =>
    Results.Ok(await repo.GetAllAsync())
    ).WithDescription("Gets all flavours.")
     .WithTags("Flavours")
     .WithOpenApi();

// GET /beers?search={search}&page={page}&pageSize={pageSize}
app.MapGet("/beers", async (BeerRepository repo, string? search, int page = 1, int pageSize = 10) =>
{
    if (page < 1 || pageSize < 1 || pageSize > 50)
        return Results.BadRequest("page must be at least 1, and pageSize must be between 1 and 50.");

    var beers = string.IsNullOrWhiteSpace(search)
        ? await repo.GetAllAsync(page, pageSize)
        : await repo.SearchAsync(search, page, pageSize);

    return Results.Ok(beers);
}).WithDescription("Gets a paginated list of beers, optionally filtered by search term (beer name, brewery, sort or flavour).")
  .WithTags("Beers")
  .WithOpenApi();

// GET /beers/count?search={search}
app.MapGet("/beers/count", async (BeerRepository repo, string? search) =>
{
    var total = await repo.CountAsync(search);
    return Results.Ok(new { total });
}).WithDescription("Gets the total number of beers, optionally filtered by search term. Used for pagination.")
  .WithTags("Beers")
  .WithOpenApi();

// GET /beers/top?limit={limit}
app.MapGet("/beers/top", async (BeerRepository repo, int limit = 5) =>
{
    if (limit < 1 || limit > 20)
        return Results.BadRequest("limit must be between 1 and 20.");

    var beers = await repo.GetTopAsync(limit, minRatings: 3);
    return Results.Ok(beers);
}).WithDescription("Gets the top rated beers (at least 3 ratings), sorted by average stars.")
  .WithTags("Beers")
  .WithOpenApi();

// GET /beers/{id}
app.MapGet("/beers/{id:int}", async (BeerRepository repo, int id) =>
{
    var beer = await repo.GetByIdAsync(id);
    return beer is null ? Results.NotFound() : Results.Ok(beer);
}).WithDescription("Gets a beer by its ID.")
  .WithTags("Beers")
  .WithOpenApi();

// GET /beers/{id}/reviews?page={page}&pageSize={pageSize}
app.MapGet("/beers/{id:int}/reviews", async (RatingRepository repo, int id, int page = 1, int pageSize = 5) =>
{
    if (page < 1 || pageSize < 1 || pageSize > 50)
        return Results.BadRequest("page must be at least 1, and pageSize must be between 1 and 50.");

    return Results.Ok(await repo.GetByBeerIdAsync(id, page, pageSize));
}).WithDescription("Gets reviews for a beer, sorted by newest first, paginated.")
  .WithTags("Ratings")
  .WithOpenApi();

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
}).WithDescription("Creates a new rating for a beer by a user. Each user can only rate a beer once.")
  .WithTags("Ratings")
  .WithOpenApi();

// PUT /ratings/{id}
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
}).WithDescription("Updates an existing rating for a beer by a user.")
  .WithTags("Ratings")
  .WithOpenApi();

// DELETE /ratings/{id}?userId={userId}
app.MapDelete("/ratings/{id:int}", async (RatingRepository repo, int id, int userId) =>
{
    var deleted = await repo.DeleteAsync(id, userId);
    return deleted
        ? Results.NoContent()
        : Results.NotFound("Rating not found, or it belongs to another user.");
}).WithDescription("Deletes an existing rating for a beer by a user.")
  .WithTags("Ratings")
  .WithOpenApi();


app.Run();