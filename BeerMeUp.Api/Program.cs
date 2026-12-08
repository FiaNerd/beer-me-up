using BeerMeUp.Api.Repositories;
using MySqlConnector;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Database connection (reads "BeerMeUpDB" from appsettings.Development.json)
builder.Services.AddMySqlDataSource(builder.Configuration.GetConnectionString("BeerMeUpDB")!);

// Repositories
builder.Services.AddScoped<FlavourRepository>();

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

app.Run();