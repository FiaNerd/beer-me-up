SET NAMES utf8mb4;

-- Docker creates the user 'beermeup_app' automatically from the .env file 
-- Restrict privileges (Least Privilege)
REVOKE ALL PRIVILEGES, GRANT OPTION FROM 'beermeup_app'@'%';

GRANT SELECT ON BeerMeUpDB.* TO 'beermeup_app'@'%';
GRANT INSERT, UPDATE, DELETE ON BeerMeUpDB.Rating TO 'beermeup_app'@'%';

FLUSH PRIVILEGES;
