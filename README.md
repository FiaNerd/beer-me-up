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

| Required             | File in this project                                                                   |
| -------------------- | -------------------------------------------------------------------------------------- |
| schema.sql           | `database/init/01_schema.sql`                                                          |
| data.sql             | `database/init/02_data.sql`                                                            |
| queries.sql          | `database/queries.sql`                                                                 |
| app/                 | `BeerMeUp.Api/` (C# API) and `BeerMeUp.Client/` (React frontend)                       |
| database-diagram.png | Submitted separately in the zip file (also shown as Mermaid at the top of this README) |
| README.md            | `README.md`                                                                            |
| reflektion.pdf       | Submitted separately in the zip file                                                   |

`database/init/03_user.sql` creates the app user with limited privileges (least privilege).
The SQL files have number prefixes because MySQL runs the files in `database/init/` in alphabetical order.

> **Note:** The assignment asks for an `app/` folder. In this project the application code is split into
> two folders instead: `BeerMeUp.Api/` (the C# API that connects to MySQL) and `BeerMeUp.Client/`
> (the React frontend). Together they are the `app/` part of the assignment.

## Tech stack

| Part     | Technology                                                         |
| -------- | ------------------------------------------------------------------ |
| Database | MySQL 8.0 in Docker (Docker Compose)                               |
| Backend  | C# .NET 8 Minimal API, MySqlConnector (plain SQL, no ORM), Swagger |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, axios                 |
| Tools    | DBeaver (SQL client), Git / GitHub                                 |


## Project stracture

```
beer-me-up/
├── compose.yml                       # MySQL container
├── .env.example                      # Template for passwords (copy to .env)
├── README.md
├── database/
│   ├── init/                         # Runs automatically the first time the database is created
│   │   ├── 01_schema.sql             # Tables, constraints, index and views
│   │   ├── 02_data.sql               # Test data
│   │   └── 03_user.sql               # App user with limited privileges
│   └── queries.sql                   # All SQL queries used by the app, with comments
├── BeerMeUp.Api/                     # C# .NET 8 API
│   ├── Program.cs                    # Endpoints, validation and error handling
│   ├── appsettings.Development.json  # Connection string
│   ├── Models/                       # BeerOverview, BeerDetails, Brewery, Flavour, Review
│   ├── Dtos/                         # CreateRatingRequest, UpdateRatingRequest
│   └── Repositories/                 # BeerRepository, RatingRepository, FlavourRepository (all SQL)
└── BeerMeUp.Client/                  # React + TypeScript frontend
    ├── vite.config.ts                # Forwards /api to the C# API
    ├── public/img/                   # Beer photos, hero images and fallback glasses
    └── src/
        ├── api.ts                    # All calls to the API (axios)
        ├── types.ts                  # Types matching the API's JSON
        ├── App.tsx                   # The page: header, hero, lists and footer
        └── components/               # Hero, TopBeers, BeerList, BeerCard, Pagination, BeerDetailsView, RatingForm …
```

## Getting started

You need Docker Desktop, the .NET 8 SDK and Node.js 20+. Run all commands from the project root.

1. Create the `.env` file and choose your own passwords (`.env` is not committed to Git):

```bash
cp .env.example .env
```

2. Start the database. The first time, the files in `database/init/` create the database with tables, views and test data:

```bash
docker compose up -d
```

Wait until `docker ps` shows `beermeup-mysql` as **(healthy)**.

3. Start the API (terminal 1):

```bash
cd BeerMeUp.Api
dotnet run --launch-profile http
```

> [!NOTE]
> The API runs on http://localhost:5075. Swagger: http://localhost:5075/swagger

4. Start the frontend (terminal 2):

```bash
cd BeerMeUp.Client
npm install
npm run dev
```

Open http://localhost:5173 🍻

Pick a user in the top right corner to simulate being logged in. **NyfikenNisse** and **TörstigaTova** have no ratings yet.

Reset the database (fresh test data, or after changing `database/init/`):

```bash
docker compose down -v
docker compose up -d
```

> [!TIP]
> If the page says "Kunde inte hämta öl" (error 502), the API is not running on port 5075.

> [!NOTE]
> Docker, the API and the frontend need to run at the same time, since this is a local project.


## API endpoints

| Method | Endpoint                                | Description                                          |
| ------ | --------------------------------------- | ---------------------------------------------------- |
| GET    | `/beers?search=&page=1&pageSize=10`     | List of beers, optionally filtered by search         |
| GET    | `/beers/count?search=`                  | Number of beers (for pagination)                     |
| GET    | `/beers/top?limit=5`                    | Top rated beers (at least 3 ratings)                 |
| GET    | `/beers/{id}`                           | One beer with flavours                               |
| GET    | `/beers/{id}/reviews?page=1&pageSize=5` | Reviews of a beer, newest first                      |
| GET    | `/flavours`                             | All flavours                                         |
| POST   | `/ratings`                              | Create a rating `{ userId, beerId, score, comment }` |
| PUT    | `/ratings/{id}`                         | Update your own rating `{ userId, score, comment }`  |
| DELETE | `/ratings/{id}?userId=`                 | Delete your own rating                               |


## Security

- **Limited database permissions (Least privilege):** The application does not connect as `root`. Instead, it uses a dedicated `beermeup_app` user that only has permission to read data and insert new rows into the `Rating` table.
- **SQL injection protection:** All SQL queries use parameterized inputs (`@beerId`, `@search`, etc.) rather than concatenating user input directly into query strings.
- **Database-level validation (Data integrity):** Constraints such as `FOREIGN KEY`, `UNIQUE`, and `CHECK` ensure that invalid or orphaned data cannot be saved in the database.
- **Credential handling:** Sensitive passwords are stored in a local `.env` file (excluded from Git). For local development convenience, the `beermeup_app` credentials are included in `03_user.sql` and `appsettings.Development.json`.