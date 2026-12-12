# Beer Me Up 🍺

Beer Me Up is an app for beer lovers where users can browse and search beers from breweries at Brewskival 2024, see details and flavours, and rate beers with 1–5 stars and a comment. Users can edit and delete their own ratings. The beer catalogue is managed by an administrator.

The focus of the project is the MySQL database: the schema, the views, the test data and the SQL queries. The C# API runs all SQL explicitly (no ORM) with parameterized queries, and the React frontend shows the result in the browser.

```
    React frontend  →  C# .NET 8 API  →  MySQL 8.0 (Docker)
    localhost:5173     localhost:5075     localhost:3308
```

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

## Submission files

| Required             | File in this project                                             |
| -------------------- | ---------------------------------------------------------------- |
| schema.sql           | `database/init/01_schema.sql`                                    |
| data.sql             | `database/init/02_data.sql`                                      |
| queries.sql          | `database/queries.sql`                                           |
| app/                 | `BeerMeUp.Api/` (C# API) and `BeerMeUp.Client/` (React frontend) |
| database-diagram.png | `database-diagram.png` (also shown at the top of this README)    |
| README.md            | `README.md`                                                      |
| reflektion.pdf       | Submitted separately in the zip file                             |

`database/init/03_user.sql` creates the app user with limited privileges (least privilege).
The SQL files have number prefixes because MySQL runs the files in `database/init/` in alphabetical order.

> **Note:** The assignment asks for an `app/` folder. In this project the application code is split into
> two folders instead: `BeerMeUp.Api/` (the C# API that connects to MySQL) and `BeerMeUp.Client/`
> (the React frontend). Together they are the `app/` part of the assignment.

# Instalation

## Container - Docker

## For backend

## Frontend

For installing dependencies
npm install or npm
npm run build
npm run dev
