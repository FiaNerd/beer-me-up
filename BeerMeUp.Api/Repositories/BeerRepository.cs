using System;
using BeerMeUp.Api.Models;
using MySqlConnector;

namespace BeerMeUp.Api.Repositories;

public class BeerRepository
{
    private readonly MySqlDataSource _dataSource;

    public BeerRepository(MySqlDataSource dataSource)
    {
        _dataSource = dataSource;
    }

    // Columns shared by all beer queries (from the BeerOverview view)
    private const string BeerColumns = """
        beer_id, beer_name, sort, abv, description,
        brewery_id, brewery_name, brewery_country,
        average_stars, total_ratings, total_reviews
        """;

    // GET ALL BEERS: paginated list, sorted by name
    public async Task<List<BeerOverview>> GetAllAsync(int page, int pageSize)
    {
        string sql = $"""
            SELECT {BeerColumns}
            FROM BeerOverview
            ORDER BY beer_name ASC, beer_id ASC
            LIMIT @limit OFFSET @offset;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@limit", pageSize);
        command.Parameters.AddWithValue("@offset", (page - 1) * pageSize);

        return await ReadBeersAsync(command);
    }

    // Runs a command and turns every row into a BeerOverview
    private static async Task<List<BeerOverview>> ReadBeersAsync(MySqlCommand command)
    {
        await using var reader = await command.ExecuteReaderAsync();

        var beers = new List<BeerOverview>();
        while (await reader.ReadAsync())
        {
            var beer = new BeerOverview();
            FillBeer(beer, reader);
            beers.Add(beer);
        }
        return beers;
    }

    // Copies the columns of one row into a beer object
    private static void FillBeer(BeerOverview beer, MySqlDataReader reader)
    {
        beer.BeerId = reader.GetInt32("beer_id");
        beer.BeerName = reader.GetString("beer_name");
        beer.Sort = reader.GetString("sort");
        beer.Abv = reader.GetDecimal("abv");
        beer.Description = reader.IsDBNull(reader.GetOrdinal("description"))
            ? null
            : reader.GetString("description");
        beer.BreweryId = reader.GetInt32("brewery_id");
        beer.BreweryName = reader.GetString("brewery_name");
        beer.Country = reader.GetString("brewery_country");
        beer.AverageStars = reader.IsDBNull(reader.GetOrdinal("average_stars"))
            ? null
            : reader.GetDecimal("average_stars");
        beer.TotalRatings = reader.GetInt64("total_ratings");
        beer.TotalReviews = reader.GetInt64("total_reviews");
    }

}
