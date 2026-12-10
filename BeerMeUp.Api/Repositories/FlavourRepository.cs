using BeerMeUp.Api.Models;
using MySqlConnector;

namespace BeerMeUp.Api.Repositories;

public class FlavourRepository
{
    private readonly MySqlDataSource _dataSource;

    public FlavourRepository(MySqlDataSource dataSource)
    {
        _dataSource = dataSource;
    }

    public async Task<List<Flavour>> GetAllAsync()
    {
        const string sql = """
            SELECT flavour_id, name AS flavour_name
            FROM Flavour
            ORDER BY name ASC;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        await using var reader = await command.ExecuteReaderAsync();

        var flavours = new List<Flavour>();

        while (await reader.ReadAsync())
        {
            flavours.Add(new Flavour
            {
                FlavourId = reader.GetInt32("flavour_id"),
                FlavourName = reader.GetString("flavour_name")
            });
        }

        return flavours;
    }
}