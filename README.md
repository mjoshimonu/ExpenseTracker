Expense Tracker Monorepo
This repository contains:

client: React frontend

server: .NET (Core) Web API backend

Prerequisites
Node.js LTS (npm or yarn/pnpm)

.NET SDK (version matching your server project, e.g., .NET 7/8)

Git

Optional:

Docker (if you plan to containerize)

Project Structure
client/ — React app (Vite/CRA/Next, update as applicable)

server/ — ASP.NET Core Web API (e.g., ExpenseTracker.API)

Getting Started
1) Clone
bash
git clone <your-repo-url>
cd <repo-name>
2) Environment Variables
Frontend (client):

Create client/.env (do not commit secrets)
Example:

text
VITE_API_BASE_URL=http://localhost:5000
Backend (server):

Ensure server/appsettings.json exists (commit non-secrets).

Create local overrides (ignored):

server/appsettings.Development.json

or server/appsettings.Local.json

Example appsettings.Development.json:

json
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
3) Install Dependencies
Client:

bash
cd client
npm install
# or: yarn / pnpm install
Server:

bash
cd ../server
dotnet restore
4) Run Locally
Run backend:

bash
cd server
dotnet build
dotnet run
# Check console output for the actual URL, e.g., http://localhost:5000 or http://localhost:5217
Run frontend:

bash
cd ../client
npm run dev
# Vite default: http://localhost:5173
# CRA default: http://localhost:3000
Update the client VITE_API_BASE_URL to match the server URL.

Scripts
Client (from client/):

npm run dev — start dev server

npm run build — production build

npm run preview — preview production build

npm test — run tests (if configured)

npm run lint — lint (if configured)

Server (from server/):

dotnet run — run API

dotnet build — build

dotnet test — run tests (if present)

dotnet ef … — EF Core commands (if using EF)

API
Base URL:

Local: http://localhost:5000 (adjust to your actual port)

Example endpoints (adjust to your implementation):

GET /api/expenses — list expenses

POST /api/expenses — create expense

GET /api/expenses/{id} — get expense by id

PUT /api/expenses/{id} — update expense

DELETE /api/expenses/{id} — delete expense

GET /api/categories — list categories

Error format:

400/404/500 with JSON payload detailing error message (customize per server setup)

CORS:

Ensure server allows the client origin(s) in appsettings or Program.cs.

Git and Ignore Rules
This repo uses separate .gitignore files:

client/.gitignore — ignores node_modules, build artifacts, env files

server/.gitignore — ignores bin/obj, user files, local appsettings, test results

If you previously committed build outputs:

bash
git rm -r --cached client/node_modules client/build
git rm -r --cached server/**/bin server/**/obj
git commit -m "Cleanup build outputs"
git push
Building for Production
Client:

bash
cd client
npm run build
# Outputs to client/dist or build (depending on tooling)
Server:

bash
cd server
dotnet publish -c Release -o ./publish
# Outputs self-contained/portable binaries depending on publish options
You can serve the client separately (static hosting) and run the API on its own domain/subdomain, or proxy through the server.

Docker (optional)
Example (adjust ports and project names):

Backend Dockerfile (server/Dockerfile):

Base: mcr.microsoft.com/dotnet/aspnet:8.0 (runtime)

Build stage: mcr.microsoft.com/dotnet/sdk:8.0

Expose 5000

Frontend Dockerfile (client/Dockerfile):

Build with node:18-alpine

Serve with nginx:alpine, copy build to /usr/share/nginx/html

docker-compose.yml (root) example:

text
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
Testing
Client:

bash
npm test
Configure Jest/Vitest/RTL as applicable.

Server:

bash
dotnet test
Troubleshooting
CORS errors: Ensure AllowedOrigins includes your client dev URL.

404s from API: Confirm base URL and route prefixes (e.g., [Route("api/[controller]")]).

Port conflicts: Change ports or stop other processes.

Missing envs: Ensure VITE_API_BASE_URL and connection strings are set locally (not committed).

Contributing
Create a feature branch from main

Commit with clear messages

Open a pull request with description and screenshots (if UI)

License
Add your chosen license (MIT/Apache-2.0/etc.).