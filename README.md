# Expense Tracker Monorepo

This monorepo contains both the frontend and backend for the **Expense Tracker** application.

- **client/** — React frontend
- **server/** — ASP.NET Core Web API backend

---

## 📦 Prerequisites

**Required**
- [Node.js LTS](https://nodejs.org/) (with npm, yarn, or pnpm)
- [.NET SDK](https://dotnet.microsoft.com/) (version matching the server project, e.g., .NET 7/8)
- [Git](https://git-scm.com/)

**Optional**
- [Docker](https://www.docker.com/) — for containerization

---

## 📂 Project Structure

client/ → React application (Vite, CRA, or Next.js)
server/ → ASP.NET Core Web API (e.g., ExpenseTracker.API)

yaml
Copy
Edit

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone <your-repo-url>
cd <repo-name>
2️⃣ Environment Variables
Frontend (client/.env)
Do not commit secrets. Example:

env
Copy
Edit
VITE_API_BASE_URL=http://localhost:5000
Backend (server/appsettings.json)
Commit only non-secret values. For local overrides, create:

server/appsettings.Development.json

or server/appsettings.Local.json

Example:

json
Copy
Edit
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*",
  "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=ExpenseTracker;Trusted_Connection=True;TrustServerCertificate=True"
  },
  "Cors": {
    "AllowedOrigins": [ "http://localhost:5173", "http://localhost:3000" ]
  }
}
3️⃣ Install Dependencies
Client

bash
Copy
Edit
cd client
npm install  # or yarn / pnpm install
Server

bash
Copy
Edit
cd ../server
dotnet restore
4️⃣ Run Locally
Backend

bash
Copy
Edit
cd server
dotnet build
dotnet run
# Check console output for the actual URL (e.g., http://localhost:5000 or http://localhost:5217)
Frontend

bash
Copy
Edit
cd ../client
npm run dev
# Vite default: http://localhost:5173
# CRA default: http://localhost:3000
Ensure VITE_API_BASE_URL in .env matches the server URL.

📜 Scripts
Client

npm run dev — start development server

npm run build — build for production

npm run preview — preview production build

npm test — run tests (if configured)

npm run lint — linting (if configured)

Server

dotnet run — run API

dotnet build — build

dotnet test — run tests

dotnet ef ... — EF Core commands (if applicable)

🌐 API Overview
Base URL

Local: http://localhost:5000 (adjust as needed)

Example Endpoints

GET /api/expenses — list expenses

POST /api/expenses — create expense

GET /api/expenses/{id} — get expense by ID

PUT /api/expenses/{id} — update expense

DELETE /api/expenses/{id} — delete expense

GET /api/categories — list categories

Error Format

Returns JSON payload with error message for 400/404/500 responses.

CORS

Configure allowed origins in appsettings.json or Program.cs.

📁 Git & Ignore Rules
Separate .gitignore files:

client/.gitignore — ignores node_modules, build artifacts, .env

server/.gitignore — ignores bin/obj, local appsettings, test results

Remove previously committed build outputs:

bash
Copy
Edit
git rm -r --cached client/node_modules client/build
git rm -r --cached server/**/bin server/**/obj
git commit -m "Cleanup build outputs"
git push
🏗 Building for Production
Client

bash
Copy
Edit
cd client
npm run build
# Outputs to client/dist or build
Server

bash
Copy
Edit
cd server
dotnet publish -c Release -o ./publish
You can:

Serve the frontend as static files separately.

Proxy frontend requests through the backend.

Deploy each independently.

🐳 Docker (Optional)
Backend (server/Dockerfile)

Base: mcr.microsoft.com/dotnet/aspnet:8.0

Build: mcr.microsoft.com/dotnet/sdk:8.0

Expose: 5000

Frontend (client/Dockerfile)

Build: node:18-alpine

Serve: nginx:alpine (copy build to /usr/share/nginx/html)

docker-compose.yml

yaml
Copy
Edit
services:
  api:
    build: ./server
    ports:
      - "5000:5000"
  web:
    build: ./client
    ports:
      - "5173:80"
    environment:
      - VITE_API_BASE_URL=http://localhost:5000
🧪 Testing
Client

bash
Copy
Edit
npm test
Configure Jest, Vitest, or RTL as needed.

Server

bash
Copy
Edit
dotnet test
🛠 Troubleshooting
CORS errors → Add your client dev URL to AllowedOrigins.

404s from API → Check base URL and route attributes.

Port conflicts → Change ports or stop conflicting processes.

Missing env vars → Set VITE_API_BASE_URL and connection strings locally.

🤝 Contributing
Create a feature branch from main

Commit changes with clear messages

Open a pull request (include description and screenshots for UI changes)

📄 License
Choose and add your license (MIT, Apache-2.0, etc.)