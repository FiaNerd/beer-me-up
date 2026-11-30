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
    procent     DECIMAL(4,2) NOT NULL,
    description TEXT,
    PRIMARY KEY (beer_id),
    FOREIGN KEY (brewery_id) REFERENCES Brewery(brewery_id),
    CHECK (procent >= 0)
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
    score      INT NOT NULL,
    comment    TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (rating_id),
    FOREIGN KEY (user_id) REFERENCES BeerUser(user_id)
        ON DELETE CASCADE,
    FOREIGN KEY (beer_id) REFERENCES Beer(beer_id)
        ON DELETE CASCADE,
    UNIQUE (user_id, beer_id),
    CHECK (score BETWEEN 1 AND 5)
) ENGINE = InnoDB;

SHOW TABLES;
DESCRIBE Beer;