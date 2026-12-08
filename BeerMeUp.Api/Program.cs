using MySqlConnector;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Database connection (reads "BeerMeUpDb" from appsettings.Development.json)
builder.Services.AddMySqlDataSource(builder.Configuration.GetConnectionString("BeerMeUpDb")!);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.Run();