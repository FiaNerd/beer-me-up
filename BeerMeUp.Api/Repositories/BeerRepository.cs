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
        beer_id, beer_name, sort, abv, description, image_url,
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

    // GET TOP BEERS: ranked by average stars.
    // Get top rated beers (minimum 3 ratings required)
    public async Task<List<BeerOverview>> GetTopAsync(int limit, int minRatings)
    {
        string sql = $"""
            SELECT {BeerColumns}
            FROM BeerOverview
            WHERE total_ratings >= @minRatings
            ORDER BY average_stars DESC, total_ratings DESC, beer_id ASC
            LIMIT @limit;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@minRatings", minRatings);
        command.Parameters.AddWithValue("@limit", limit);

        return await ReadBeersAsync(command);
    }


    // Search filter shared by SearchAsync and CountAsync, so the list and the count always match
    private const string SearchFilter = """
        WHERE bo.beer_name LIKE CONCAT('%', @search, '%')
        OR bo.brewery_name LIKE CONCAT('%', @search, '%')
        OR bo.sort LIKE CONCAT('%', @search, '%')
        OR EXISTS (
                SELECT *
                FROM BeerFlavour AS bf
                INNER JOIN Flavour AS f ON bf.flavour_id = f.flavour_id
                WHERE bf.beer_id = bo.beer_id
                AND f.name LIKE CONCAT('%', @search, '%')
        )
        """;

    // COUNT BEERS: total number of beers (optionally matching a search), used for pagination
    public async Task<int> CountAsync(string? search)
    {
        bool hasSearch = !string.IsNullOrWhiteSpace(search);

        string sql = hasSearch
            ? $"""
                SELECT COUNT(*)
                FROM BeerOverview AS bo
                {SearchFilter};
                """
            : "SELECT COUNT(*) FROM BeerOverview;";

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);

        if (hasSearch)
        {
            command.Parameters.AddWithValue("@search", CleanSearch(search!));
        }


        // COUNT(*) returns a BIGINT (long), so it is converted to int
        var result = await command.ExecuteScalarAsync();
        return Convert.ToInt32(result);
    }

    // SEARCH BEERS: by beer name, brewery, sort and flavour, paginated list, sorted by name
    public async Task<List<BeerOverview>> SearchAsync(string search, int page, int pageSize)
    {
        string sql = $"""
            SELECT {BeerColumns}
            FROM BeerOverview AS bo
            {SearchFilter}
            ORDER BY bo.beer_name ASC, bo.beer_id ASC
            LIMIT @limit OFFSET @offset;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@search", CleanSearch(search!));
        command.Parameters.AddWithValue("@limit", pageSize);
        command.Parameters.AddWithValue("@offset", (page - 1) * pageSize);

        return await ReadBeersAsync(command);
    }

    // GET SINGLE BEER + FLAVOURS: returns null if the beer does not exist
    public async Task<BeerDetails?> GetByIdAsync(int beerId)
    {
        const string sql = """
            SELECT bo.beer_id, bo.beer_name, bo.sort, bo.abv, bo.description, bo.image_url,
                   bo.brewery_id, bo.brewery_name, bo.brewery_country,
                   bo.average_stars, bo.total_ratings, bo.total_reviews,
                   fl.flavours
            FROM BeerOverview AS bo
            INNER JOIN BeerFlavourList AS fl ON bo.beer_id = fl.beer_id
            WHERE bo.beer_id = @beerId;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@beerId", beerId);
        await using var reader = await command.ExecuteReaderAsync();

        if (!await reader.ReadAsync())
        {
            return null;
        }

        var beer = new BeerDetails();
        FillBeer(beer, reader);
        beer.Flavours = reader.GetString("flavours");
        return beer;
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
        beer.ImageUrl = reader.IsDBNull(reader.GetOrdinal("image_url"))
            ? null
            : reader.GetString("image_url");
        beer.BreweryId = reader.GetInt32("brewery_id");
        beer.BreweryName = reader.GetString("brewery_name");
        beer.Country = reader.GetString("brewery_country");
        beer.AverageStars = reader.IsDBNull(reader.GetOrdinal("average_stars"))
            ? null
            : reader.GetDecimal("average_stars");
        beer.TotalRatings = reader.GetInt64("total_ratings");
        beer.TotalReviews = reader.GetInt64("total_reviews");
    }

    // Prevents %, _ and \ from acting as special search symbols in SQL LIKE
    private static string CleanSearch(string search) =>
        search.Replace("\\", "\\\\").Replace("%", "\\%").Replace("_", "\\_");


}
