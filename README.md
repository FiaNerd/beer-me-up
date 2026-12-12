# Beer Me Up 🍺

Beer Me Up is an app for beer lovers where users can browse and search beers from breweries at Brewskival 2024, see details and flavours, and rate beers with 1–5 stars and a comment. Users can edit and delete their own ratings. The beer catalogue is managed by an administrator.

The focus of the project is the MySQL database: the schema, the views, the test data and the SQL queries. The C# API runs all SQL explicitly (no ORM) with parameterized queries, and the React frontend shows the result in the browser. 


## ER-diagram

```mermaid
erDiagram
    Brewery ||--o{ Beer : "1 : 0..*"
    BeerUser ||--o{ Rating : "1 : 0..*"
    Beer ||--o{ Rating : "1 : 0..*"
    Beer ||--o{ BeerFlavour : "1 : 0..*"
    Flavour ||--o{ BeerFlavour : "1 : 0..*"

    BeerUser {
        int user_id PK
        varchar user_name UK
    }

    Brewery {
        int brewery_id PK
        varchar name UK "composite UK (name, country)"
        varchar country UK "composite UK (name, country)"
    }

    Beer {
        int beer_id PK
        int brewery_id FK, UK "composite UK (brewery_id, name)"
        varchar name UK "composite UK (brewery_id, name)"
        varchar sort
        decimal abv "CHECK >= 0"
        text description "nullable"
        varchar image_url "nullable"
    }

    Flavour {
        int flavour_id PK
        varchar name UK
    }

    BeerFlavour {
        int beer_id PK, FK
        int flavour_id PK, FK
    }

    Rating {
        int rating_id PK
        int user_id FK, UK "composite UK (user_id, beer_id)"
        int beer_id FK, UK "composite UK (user_id, beer_id)"
        tinyint score "unsigned, 1-5"
        varchar comment "nullable, max 500"
        datetime created_at "default CURRENT_TIMESTAMP"
    }
```

# Instalation

## Container - Docker

## For backend

## Frontend

For installing dependencies
npm install or npm
npm run build
npm run dev
