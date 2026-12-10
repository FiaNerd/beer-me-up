using BeerMeUp.Api.Dtos;
using BeerMeUp.Api.Models;
using MySqlConnector;

namespace BeerMeUp.Api.Repositories;

public class RatingRepository
{
    private readonly MySqlDataSource _dataSource;

    public RatingRepository(MySqlDataSource dataSource)
    {
        _dataSource = dataSource;
    }

    // GET REVIEWS FOR A BEER: newest first, paginated
    public async Task<List<Review>> GetByBeerIdAsync(int beerId, int page, int pageSize)
    {
        const string sql = """
            SELECT r.rating_id, u.user_name, r.score, r.comment, r.created_at
            FROM Rating AS r
            INNER JOIN BeerUser AS u ON r.user_id = u.user_id
            WHERE r.beer_id = @beerId
            ORDER BY r.created_at DESC, r.rating_id DESC
            LIMIT @limit OFFSET @offset;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@beerId", beerId);
        command.Parameters.AddWithValue("@limit", pageSize);
        command.Parameters.AddWithValue("@offset", (page - 1) * pageSize);
        await using var reader = await command.ExecuteReaderAsync();

        var reviews = new List<Review>();

        while (await reader.ReadAsync())
        {
            reviews.Add(new Review
            {
                RatingId = reader.GetInt32("rating_id"),
                UserName = reader.GetString("user_name"),
                Score = reader.GetInt32("score"),
                Comment = reader.IsDBNull(reader.GetOrdinal("comment"))
                    ? null
                    : reader.GetString("comment"),
                CreatedAt = reader.GetDateTime("created_at")
            });
        }

        return reviews;
    }

    // CREATE RATING: returns the id of the new rating
    public async Task<long> CreateAsync(CreateRatingRequest request)
    {
        const string sql = """
            INSERT INTO Rating (user_id, beer_id, score, comment)
            VALUES (@userId, @beerId, @score, @comment);
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@userId", request.UserId);
        command.Parameters.AddWithValue("@beerId", request.BeerId);
        command.Parameters.AddWithValue("@score", request.Score);
        command.Parameters.AddWithValue("@comment", request.Comment);

        await command.ExecuteNonQueryAsync();
        return command.LastInsertedId;
    }

    // UPDATE RATING: only the user who wrote the rating can change it
    // Returns false if the rating does not exist or belongs to another user
    public async Task<bool> UpdateAsync(int ratingId, UpdateRatingRequest request)
    {
        const string sql = """
            UPDATE Rating
            SET score = @score,
                comment = @comment
            WHERE rating_id = @ratingId
              AND user_id = @userId;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@score", request.Score);
        command.Parameters.AddWithValue("@comment", request.Comment);
        command.Parameters.AddWithValue("@ratingId", ratingId);
        command.Parameters.AddWithValue("@userId", request.UserId);

        var rowsAffected = await command.ExecuteNonQueryAsync();
        return rowsAffected > 0;
    }


    // DELETE RATING: only the user who wrote the rating can delete it
    // Returns false if the rating does not exist or belongs to another user
    public async Task<bool> DeleteAsync(int ratingId, int userId)
    {
        const string sql = """
            DELETE FROM Rating
            WHERE rating_id = @ratingId
              AND user_id = @userId;
            """;

        await using var connection = await _dataSource.OpenConnectionAsync();
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@ratingId", ratingId);
        command.Parameters.AddWithValue("@userId", userId);

        var rowsAffected = await command.ExecuteNonQueryAsync();
        return rowsAffected > 0;
    }
}