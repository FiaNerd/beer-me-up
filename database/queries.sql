USE BeerMeUpDB;

-- GET ALL BEERS: Overview list of all beers
SELECT 
    beer_id,
    beer_name,
    sort,
    abv,
    image_url,
    brewery_name,
    brewery_country,
    average_stars,
    total_ratings,
    total_reviews                                   
FROM BeerOverview
ORDER BY beer_name ASC, beer_id ASC
LIMIT 10 OFFSET 0;


-- SEARCH BEERS: By beer name, brewery, sort or flavour (test with 'Kaffe')
SELECT beer_id, beer_name, sort, abv, image_url, brewery_name, brewery_country,
       average_stars, total_ratings, total_reviews
FROM BeerOverview AS bo
WHERE bo.beer_name LIKE CONCAT('%', 'Kaffe', '%')
   OR bo.brewery_name LIKE CONCAT('%', 'Kaffe', '%')
   OR bo.sort LIKE CONCAT('%', 'Kaffe', '%')
   OR EXISTS (
        SELECT *
        FROM BeerFlavour AS bf
        INNER JOIN Flavour AS f ON bf.flavour_id = f.flavour_id
        WHERE bf.beer_id = bo.beer_id
          AND f.name LIKE CONCAT('%', 'Kaffe', '%')
   )
ORDER BY bo.beer_name ASC, bo.beer_id ASC
LIMIT 10 OFFSET 0;


-- COUNT BEERS: Total number of beers, used for pagination (total pages = CEIL(total / page size))
SELECT COUNT(*) AS total_beers
FROM BeerOverview;


-- COUNT SEARCH RESULTS: Same filter as SEARCH BEERS, so the count always matches the list (test with 'Kaffe')
SELECT COUNT(*) AS total_beers
FROM BeerOverview AS bo
WHERE bo.beer_name LIKE CONCAT('%', 'Kaffe', '%')
   OR bo.brewery_name LIKE CONCAT('%', 'Kaffe', '%')
   OR bo.sort LIKE CONCAT('%', 'Kaffe', '%')
   OR EXISTS (
        SELECT *
        FROM BeerFlavour AS bf
        INNER JOIN Flavour AS f ON bf.flavour_id = f.flavour_id
        WHERE bf.beer_id = bo.beer_id
          AND f.name LIKE CONCAT('%', 'Kaffe', '%')
   );


-- GET SINGLE BEER + FLAVOURS: Beer details (test with beer_id = 21 / MangoFeber)
SELECT
    bo.beer_id,
    bo.beer_name,
    bo.sort,
    bo.abv,
    bo.description,
    bo.image_url,
    bo.brewery_name,
    bo.brewery_country,
    bo.average_stars,
    bo.total_ratings,
    bo.total_reviews,                               
    fl.flavours
FROM BeerOverview AS bo
INNER JOIN BeerFlavourList AS fl ON bo.beer_id = fl.beer_id
WHERE bo.beer_id = 21;


-- GET REVIEWS FOR A BEER: Comments & scores (test with beer_id = 21)
SELECT 
    r.rating_id,
    u.user_name,
    r.score,
    r.comment,
    r.created_at
FROM Rating AS r
INNER JOIN BeerUser AS u ON r.user_id = u.user_id
WHERE r.beer_id = 21
ORDER BY r.created_at DESC, r.rating_id DESC
LIMIT 5 OFFSET 0;


-- GET ALL BREWERIES: Including breweries without beers
SELECT 
    br.brewery_id,
    br.name AS brewery_name,
    br.country,
    COUNT(b.beer_id) AS total_beers
FROM Brewery AS br
LEFT JOIN Beer AS b ON br.brewery_id = b.brewery_id
GROUP BY br.brewery_id, br.name, br.country
ORDER BY br.name ASC;


-- GET ALL FLAVOURS
SELECT 
    flavour_id,
    name AS flavour_name
FROM Flavour
ORDER BY name ASC;


-- GET TOP 5 BEERS: Ranked by average stars (requires at least 3 ratings)
SELECT
    beer_id,
    beer_name,
    sort,
    abv,
    image_url,
    brewery_name,
    brewery_country,
    average_stars,
    total_ratings,
    total_reviews                               
FROM BeerOverview
WHERE total_ratings >= 3
ORDER BY average_stars DESC, total_ratings DESC, beer_id ASC
LIMIT 5 OFFSET 0;


-- CREATE Rating: Add a new rating and comment
INSERT INTO Rating (user_id, beer_id, score, comment)
VALUES (11, 20, 5, 'Fresh and very sour!');


-- UPDATE Rating: possible to edit users comment and rating
UPDATE Rating
SET score = 5,
    comment = 'It is good, but the aftertaste was not really my favourite'
WHERE rating_id = 5
  AND user_id = 1;


-- DELETE Rating: delete rating and the comment 
DELETE FROM Rating
WHERE rating_id = 5
  AND user_id = 1;



-- =========================================================
-- REPORTS: GROUP BY with aggregate functions
-- =========================================================

-- REPORT: Overall rating statistics
SELECT
    COUNT(*)                AS total_ratings,
    COUNT(comment)          AS total_reviews,
    COUNT(DISTINCT user_id) AS users_who_rated,
    COUNT(DISTINCT beer_id) AS beers_rated,
    ROUND(AVG(score), 2)    AS average_score
FROM Rating;


-- REPORT: Average rating per brewery (only breweries with at least 3 ratings)
SELECT
    br.name AS brewery_name,
    COUNT(r.rating_id)     AS total_ratings,
    ROUND(AVG(r.score), 1) AS average_stars
FROM Brewery AS br
INNER JOIN Beer AS b   ON br.brewery_id = b.brewery_id
INNER JOIN Rating AS r ON b.beer_id = r.beer_id
GROUP BY br.brewery_id, br.name
HAVING COUNT(r.rating_id) >= 3
ORDER BY average_stars DESC;


-- REPORT: Number of ratings per year (test data has dates on both sides of the year boundary)
SELECT YEAR(created_at)      AS rating_year,
       COUNT(*)              AS total_ratings,
       ROUND(AVG(score), 2)  AS average_score
FROM Rating
GROUP BY YEAR(created_at)
ORDER BY rating_year;
