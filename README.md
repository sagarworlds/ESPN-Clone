# ESPN Cricinfo Clone - Cricket Portal

[![C#](https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=csharp&logoColor=white)](https://learn.microsoft.com/en-us/dotnet/csharp/)
[![.NET](https://img.shields.io/badge/.NET%2010-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Angular](https://img.shields.io/badge/Angular%2019-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-CC2927?style=for-the-badge&logo=microsoft-sql-server&logoColor=white)](https://www.microsoft.com/en-us/sql-server/)
[![SignalR](https://img.shields.io/badge/SignalR-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://learn.microsoft.com/en-us/aspnet/core/signalr/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap%205.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![RxJS](https://img.shields.io/badge/RxJS-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)

---

## 🌟 Key Features

1. **Live Match Center**
   - Live match dashboard featuring current run-rate, required runs, and wickets.
   - Comprehensive scorecard for both innings including batsman status (runs, balls, 4s, 6s, dismissal type) and bowler statistics (overs, runs, wickets, economy, maidens).
   - Real-time **Fall of Wickets** tracking and team squads listing.

2. **SignalR Real-Time Stream**
   - Instant commentary updates and scoreboard changes pushed from backend to client via WebSockets.
   - Dynamic UI state transitions (e.g. ball-by-ball updates, boundary indicators, wicket flashes) without page refreshes.

3. **Background Services & Data Scraping**
   - **Cricinfo RSS Scraper**: Background scheduler that automatically parses ESPN Cricinfo's live RSS feeds (`livescores.xml`) using `HtmlAgilityPack` to update active matches.
   - **Live Match Simulator**: An intelligent hosted service that simulates active cricket matches ball-by-ball with realistic events (runs, extras, wickets, boundaries) and live commentary when R[...]
   - **Scraping Control Center**: An administrative control panel to manage, trigger, and view logs of background scrape jobs.

4. **JWT Authentication & User Roles**
   - Role-based authorization: **RegisteredUser**, **Editor**, and **Administrator**.
   - Secured route guards in Angular and API endpoints using JSON Web Tokens (JWT).
   - Role-based capabilities (e.g., publishing news requires `Editor`/`Administrator` privileges; starting scraper jobs requires `Administrator` role).

5. **News & Media Portal**
   - Feature-rich article publishing system supporting multiple categories (Featured, Match Preview, Pitch Report).
   - Dynamic news feed on the dashboard with full-article detail view.

6. **Player Directory & Career Analytics**
   - Detailed profiles for cricketers featuring biographical summaries.
   - Advanced career analytics displaying stats across **Test**, **ODI**, and **T20** formats (Matches, Innings, Runs, Averages, Strike Rates, Centuries/Fifties, Wickets, Best Bowling, etc.).

---

## 🏗️ Architecture & Tech Stack

### Backend (`/backend/CricketPortal.API`)
- **Framework**: .NET 10.0 (ASP.NET Core Web API)
- **Database Access**: Entity Framework Core 10 (Code-First with SQL Server LocalDB)
- **Real-Time Communication**: SignalR Hubs (`/hubs/match`)
- **Web Scraping**: `HtmlAgilityPack` (for parsing RSS live score documents)
- **Security**: JWT Bearer Authentication (`Microsoft.AspNetCore.Authentication.JwtBearer`)
- **Documentation**: ASP.NET Core OpenAPI/Swagger

### Frontend (`/frontend`)
- **Framework**: Angular 19
- **State Management & Events**: RxJS Observables
- **Styling**: Bootstrap 5.3 + Custom CSS
- **Real-time Client**: `@microsoft/signalr`

---

## 📁 Directory Structure

```text
ESPN-Clone/
├── run-project.bat                 # Unified startup script for both API and UI
├── backend/
│   └── CricketPortal.API/          # ASP.NET Core 10 Web API
│       ├── Controllers/            # API endpoints (Auth, Matches, News, Players, Scraping)
│       ├── Data/                   # DbContext and DbInitializer (Auto-migration & Seeding)
│       ├── Hubs/                   # SignalR Real-Time Match Hub
│       ├── Models/                 # DB Entities & DTO schemas
│       ├── Services/               # Scraper providers & Live Match Simulator
│       ├── Program.cs              # Web application builder and pipeline configuration
│       └── appsettings.json        # Database ConnectionStrings and JWT configurations
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/         # Angular Components (dashboard, match-center, news, players, scraping)
    │   │   ├── interceptors/       # JWT Bearer Token Injector
    │   │   ├── models/             # TypeScript type definitions
    │   │   ├── services/           # REST client & SignalR integration service
    │   │   └── app.routes.ts       # Client-side router mappings
    │   ├── styles.css              # Global styles
    │   └── main.ts                 # App bootstrapping
    └── package.json                # Frontend scripts and dependencies
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- [.NET 10.0 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [SQL Server LocalDB](https://learn.microsoft.com/sql/database-engine/configure-windows/sql-server-express-localdb) (comes standard with Visual Studio/MSBuild)

---

### Step-by-Step Setup

#### 1. Setup Backend Database & Configuration
The API is configured to use **SQL Server LocalDB** out of the box. No manual database setup is required!
On its first run, Entity Framework Core will:
1. Automatically run database migrations.
2. Initialize and seed the database with mock teams, matches, live commentary, news articles, default user roles, and players.

If you need to change the database server, open [appsettings.json](file:///d:/Study/ESPN-Clone/backend/CricketPortal.API/appsettings.json) and modify the `DefaultConnection` string:
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR_SERVER;Database=CricketPortalDb;Trusted_Connection=True;TrustServerCertificate=True"
}
```

#### 2. Install Frontend Dependencies
Open your terminal in the frontend directory and install the packages:
```bash
cd frontend
npm install
```

#### 3. Run the Application
You can run the entire application (API and Angular server) simultaneously using the convenience script at the root:
```bash
# Double click or run in terminal from root directory
.\run-project.bat
```

Alternatively, you can start the components manually in separate terminals:

**Start the ASP.NET Core API:**
```bash
cd backend\CricketPortal.API
dotnet run
```
*API will run on: `http://localhost:5280`*
*OpenAPI Spec can be viewed at: `http://localhost:5280/openapi/v1.json`*

**Start the Angular Client:**
```bash
cd frontend
npm start
```
*Frontend will run on: `http://localhost:4200`*

---

## 🔑 Seeding Users (Credentials)
The database is auto-seeded with the following users for testing permissions and roles:

| Username | Password | Role | Access Level |
|---|---|---|---|
| **admin** | `adminPassword123` | `Administrator` | Full dashboard access, scraper job controls |
| **editor** | `editorPassword123` | `Editor` | Can write and publish news articles |
| **user** | `userPassword123` | `RegisteredUser` | General portal viewer |

---

## 🔌 API Reference & Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| **POST** | `/api/auth/register` | Register a new user | None |
| **POST** | `/api/auth/login` | Authenticate and obtain JWT token | None |
| **GET** | `/api/matches` | Get list of all matches (Live, Completed, Upcoming) | None |
| **GET** | `/api/matches/{id}` | Get details of a specific match | None |
| **GET** | `/api/matches/{id}/scorecard` | Get match scorecard innings details | None |
| **GET** | `/api/matches/{id}/commentary` | Get match commentary history | None |
| **GET** | `/api/news` | Get all news articles | None |
| **POST** | `/api/news` | Publish a new news article | JWT (Editor / Admin) |
| **GET** | `/api/players` | Query players directory (supports optional `?name=` query) | None |
| **GET** | `/api/scraping/jobs` | Retrieve all background scraping cron jobs | JWT (Admin) |
| **POST** | `/api/scraping/run/{jobName}` | Force trigger a scraping schedule job | JWT (Admin) |
