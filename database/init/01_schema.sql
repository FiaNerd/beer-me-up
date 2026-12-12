SET NAMES utf8mb4;
DROP DATABASE IF EXISTS BeerMeUpDB;
CREATE DATABASE BeerMeUpDB CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;

USE BeerMeUpDB;

CREATE TABLE BeerUser (
    user_id   INT NOT NULL AUTO_INCREMENT,
    user_name VARCHAR(50) NOT NULL UNIQUE,
    PRIMARY KEY (user_id)
) ENGINE = InnoDB;

CREATE TABLE Brewery (
    brewery_id INT NOT NULL AUTO_INCREMENT,
    name       VARCHAR(100) NOT NULL,
    country    VARCHAR(50) NOT NULL,
    PRIMARY KEY (brewery_id),
    UNIQUE (name, country)
) ENGINE = InnoDB;

CREATE TABLE Flavour (
    flavour_id INT NOT NULL AUTO_INCREMENT,
    name       VARCHAR(50) NOT NULL UNIQUE,
    PRIMARY KEY (flavour_id)
) ENGINE = InnoDB;

-- One-to-many: One brewery can have many beers, one beer can only belong to one brewery
CREATE TABLE Beer (
    beer_id     INT NOT NULL AUTO_INCREMENT,
    brewery_id  INT NOT NULL,
    name        VARCHAR(100) NOT NULL,
    sort        VARCHAR(50) NOT NULL,
    abv         DECIMAL(4,2) NOT NULL,
    description TEXT,
    image_url   VARCHAR(255) NULL,
    PRIMARY KEY (beer_id),
    FOREIGN KEY (brewery_id) REFERENCES Brewery(brewery_id)
        ON DELETE RESTRICT,
    UNIQUE (brewery_id, name),
    CHECK (abv >= 0)
) ENGINE = InnoDB;


-- Many-to-many: one beer can have many flavours, and one flavour can belong to many beers
CREATE TABLE BeerFlavour (
    beer_id    INT NOT NULL,
    flavour_id INT NOT NULL,
    PRIMARY KEY (beer_id, flavour_id),
    FOREIGN KEY (beer_id) REFERENCES Beer(beer_id)
        ON DELETE CASCADE,
    FOREIGN KEY (flavour_id) REFERENCES Flavour(flavour_id)
        ON DELETE CASCADE
) ENGINE = InnoDB;

CREATE TABLE Rating (
    rating_id  INT NOT NULL AUTO_INCREMENT,
    user_id    INT NOT NULL,
    beer_id    INT NOT NULL,
    score      TINYINT UNSIGNED NOT NULL,
    comment    VARCHAR(500),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (rating_id),
    FOREIGN KEY (user_id) REFERENCES BeerUser(user_id)
        ON DELETE CASCADE,
    FOREIGN KEY (beer_id) REFERENCES Beer(beer_id)
        ON DELETE CASCADE,
    UNIQUE (user_id, beer_id),
    CHECK (score BETWEEN 1 AND 5)
) ENGINE = InnoDB;


-- Speeds up "reviews for a beer": filter on beer_id, sort on created_at
CREATE INDEX idx_rating_beer_created ON Rating (beer_id, created_at);

CREATE VIEW BeerOverview AS
SELECT
    b.beer_id,
    b.name AS beer_name,
    b.sort,
    b.abv,
    b.description,
    b.image_url,
    br.brewery_id,
    br.name AS brewery_name,
    br.country AS brewery_country,
    ROUND(AVG(r.score), 1) AS average_stars,
    COUNT(r.score) AS total_ratings,
    COUNT(r.comment) AS total_reviews
FROM Beer AS b
INNER JOIN Brewery AS br
    ON b.brewery_id = br.brewery_id
LEFT JOIN Rating AS r
    ON b.beer_id = r.beer_id
GROUP BY
    b.beer_id,
    b.name,
    b.sort,
    b.abv,
    b.description,
    b.image_url,
    br.brewery_id,
    br.name,
    br.country;


CREATE VIEW BeerFlavourList AS
SELECT
    b.beer_id,
    COALESCE(GROUP_CONCAT(f.name ORDER BY f.name SEPARATOR ', '),
             'No flavours listed') AS flavours
FROM Beer AS b
LEFT JOIN BeerFlavour AS bf ON b.beer_id = bf.beer_id
LEFT JOIN Flavour AS f      ON bf.flavour_id = f.flavour_id
GROUP BY b.beer_id;
