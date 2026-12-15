# Beer Me Up 🍺

Beer Me Up is an app for beer lovers where users can browse and search beers from breweries at Brewskival 2024, see details and flavours, and rate beers with 1–5 stars and a comment. Users can edit and delete their own ratings. The beer catalogue is managed by an administrator.

The focus of the project is the MySQL database: the schema, the views, the test data and the SQL queries. The C# API runs all SQL explicitly (no ORM) with parameterized queries, and the React frontend shows the result in the browser.

```
    React frontend  →  C# .NET 8 API  →  MySQL 8.0 (Docker)
    localhost:5173     localhost:5075     localhost:3308
```
## Contents

- [ER-diagram](#er-diagram)
- [Submission files](#submission-files)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [API endpoints](#api-endpoints)
- [Security](#security)
- [How this project was built](#how-this-project-was-built)
- [Sources](#sources)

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

### Relationships

- **Brewery 1 – N Beer:** a brewery can have many beers, but a beer belongs to exactly one brewery.
- **Beer N – M Flavour:** solved with the junction table `BeerFlavour`.
- **BeerUser N – M Beer:** solved with `Rating`, which also stores the score, comment and date.
  `UNIQUE (user_id, beer_id)` makes sure that each user can only rate a beer once.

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
| Tools    | DBeaver (SQL client), Git / GitHub, Terminal, VS Code              |


## Project structure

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
│   ├── appsettings.Development.json  # Logging settings (connection string is in .env)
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

1. **Configure Environment Variables:**
   Copy the example file in the terminal (`.env` is ignored by Git):

   ```bash
   cp .env.example .env
   ```

   *(Alternatively, create a `.env` file manually in the project root and copy the contents from `.env.example`.)*

   Open `.env` and replace the placeholder values with your own passwords. Keep `MYSQL_USER=beermeup_app`, and use the same password in `MYSQL_PASSWORD` and in `Password=` in `ConnectionStrings__BeerMeUpDB`.


2. **Start the database:** The first time, the files in `database/init/` create the database with tables, views and test data:

    ```bash
    docker compose up -d
    ```

    Wait until `docker ps` shows `beermeup-mysql` as **(healthy)**.

3. **Start the API (terminal 1):**

    ```bash
    cd BeerMeUp.Api
    dotnet run --launch-profile http
    ```

> [!NOTE]
> The API runs on http://localhost:5075. Swagger: http://localhost:5075/swagger

4. **Start the frontend (terminal 2):**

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

* **Secret Management:** All database credentials and the connection string are stored in `.env` (excluded from Git via `.gitignore`). Docker creates the `beermeup_app` user from `.env` on startup, and `Program.cs` loads the connection string from `.env` at runtime. No passwords are stored in `appsettings.Development.json`, `03_user.sql` or any other current source file.
* **Least Privilege (`REVOKE` & `GRANT`):** The C# API connects using the dedicated `beermeup_app` user instead of `root`. In `03_user.sql`, default privileges are first revoked (`REVOKE ALL PRIVILEGES`) and then strictly limited to `SELECT` across the database and `INSERT`, `UPDATE`, and `DELETE` **only** on the `Rating` table. Administrative tasks (such as adding beers or breweries) require logging in as `root`.
* **Safe Search Input:** `%`, `_` and `\` in the search text are escaped (`CleanSearch` in `BeerRepository.cs`), so they are searched as normal characters instead of acting as `LIKE` wildcards.
* **SQL Injection Protection:** All SQL queries in the C# repositories use parameterized commands (`MySqlParameter`), ensuring user input is strictly treated as data rather than executable SQL.
* **Referential Integrity & Constraints:** Foreign keys (`ON DELETE RESTRICT` / `CASCADE`), `CHECK` constraints (`abv >= 0`, `score BETWEEN 1 AND 5`), and composite `UNIQUE` keys enforce data integrity directly at the database level.


## How This Project Was Built

1. **Database Setup:** Set up MySQL 8.0 using Docker and Docker Compose, managing all credentials securely via a `.env` file.
2. **Schema, Views & ER Diagram:** Designed the normalized tables (3NF), keys, relationships, index, and views (`BeerOverview`, `BeerFlavourList`), mapped out the ER diagram in Mermaid, and wrote `01_schema.sql` with `utf8mb4` encoding to support Swedish characters (å, ä, ö).
3. **Seed Data & Permissions:** Configured `03_user.sql` to enforce least-privilege access for the app user created from `.env`. Used AI to generate realistic mock data in `02_data.sql` (including edge cases like unrated users and multi-year ratings) to thoroughly test the queries.
4. **SQL Queries & Reports:** Wrote and verified all application queries and analytical reports (`GROUP BY`, `HAVING`, aggregates) in DBeaver (`queries.sql`).
5. **C# Backend API:** Built the core API incrementally—one repository at a time—using explicit SQL, parameterized queries, and input validation.
6. **Frontend (Bonus Demo):** Added a simple web interface to visually demonstrate the API endpoints in a browser.
7. **Cross-Platform Tested:** Verified to build and run cleanly from a fresh setup on both **macOS** and **Windows** (Docker Desktop, .NET 8 SDK, and Node.js).


### Development Workflow & AI Disclosure
* **Version Control:** Developed iteratively using Git feature branches and small, focused commits.
* **AI Usage:** All core database design, SQL logic, views, reports, and C# backend architecture were written by me. I used an AI assistant as a **sounding board** to discuss concepts, review my code, and generate mock data. The optional frontend (React, TypeScript, Tailwind CSS) was generated with AI assistance solely as a visual demo layer outside the core assignment scope.


## Sources

- Course material, Databasteknik (Jensen DevOps M26)
- [DataCamp – SQL courses](https://www.datacamp.com/)
- [W3Schools – SQL Tutorial](https://www.w3schools.com/sql/default.asp)
- [MySQL 8.0 Reference Manual](https://dev.mysql.com/doc/refman/8.0/en/)
- [MySqlConnector documentation](https://mysqlconnector.net/)
- [Minimal APIs in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis)
- [Mermaid ER diagrams](https://mermaid.js.org/syntax/entityRelationshipDiagram.html)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [React](https://react.dev/), [Vite](https://vite.dev/) and [Tailwind CSS](https://tailwindcss.com/docs)
- Claude (AI assistant), used as described in *AI Usage* above