SET NAMES utf8mb4;

CREATE USER IF NOT EXISTS 'beermeup_app'@'%' IDENTIFIED BY 'BeerMe_App_2026!';

GRANT SELECT ON BeerMeUpDB.* TO 'beermeup_app'@'%';

GRANT INSERT, UPDATE, DELETE ON BeerMeUpDB.Rating TO 'beermeup_app'@'%';

FLUSH PRIVILEGES;