# Pizza Ordering System 🍕

A full-stack web application for ordering pizzas, built with the **PERN stack** (PostgreSQL, Express, React, Node.js) and containerized using **Docker**.

## 🛠️ Technology Stack

### Frontend
- **React.js** (with TypeScript)
- **Nginx** (for production serving)
- **Testing Library** for DOM testing

### Backend
- **Node.js & Express.js**
- **TypeScript**
- **PostgreSQL** (Relational Database)
- **pg** (PostgreSQL client for Node.js)

### Infrastructure
- **Docker & Docker Compose** for local development and production deployment.

## 🚀 Getting Started

Follow these instructions to get the application up and running on your local machine.

### Prerequisites
Make sure you have the following installed on your machine:
- [Docker](https://www.docker.com/products/docker-desktop)
- [Docker Compose](https://docs.docker.com/compose/install/)
- *Node.js and npm (optional for local non-Docker development)*

### 1. Clone the repository

```bash
git clone https://github.com/OjureFred/Pizza-Ordering-System.git
cd Pizza-Ordering-System
```

### 2. Environment Variables

Create a `.env` file in the root of the project using the provided example:

```bash
cp .env.example .env
```
Ensure your database credentials match between the environments and the `docker-compose` settings.

### 3. Start the application (using Docker)

The easiest way to start the entire full-stack application is by using Docker Compose.

```bash
# Build and start the containers in detached mode
docker compose up --build -d
```

This will automatically:
1. Initialize the **PostgreSQL** database and run any init scripts.
2. Build and start the **Backend API** on port `3000`.
3. Build and start the **Frontend React App** on port `3001`.

### 4. Access the Application

Once the containers are running, you can access the services here:
- **Frontend App**: [http://localhost:3001](http://localhost:3001)
- **Backend API**: [http://localhost:3000](http://localhost:3000)
- **PostgreSQL DB**: `localhost:5432`

## 🗄️ Project Structure

```
Pizza-Ordering-System/
├── backend/               # Express API and Node.js backend logic
│   ├── src/               # Application code (controllers, routes, db connection)
│   ├── Dockerfile         # Production Docker build for API
│   ├── Dockerfile.dev     # Development Docker build for API
│   └── package.json       # Backend dependencies
│
├── frontend/              # React application
│   ├── public/            # Static files
│   ├── src/               # React components, pages, and hooks
│   ├── Dockerfile         # Production Docker build for React
│   ├── Dockerfile.dev     # Development Docker build for React
│   └── package.json       # Frontend dependencies
│
├── scripts/               # Database initialization scripts (.sql)
├── docker-compose.yaml    # Services specification for local development
├── docker-compose.prod.yaml # Services specification for production deployment
└── README.md
```

## 🧹 Useful Docker Commands

- **Stop the containers**:
  ```bash
  docker compose down
  ```
- **Stop containers and completely remove the database volumes**:
  *(Warning: this will delete all data inside your local database!)*
  ```bash
  docker compose down -v
  ```
- **View logs for all services**:
  ```bash
  docker compose logs -f
  ```
- **View logs for a specific service** (e.g., frontend):
  ```bash
  docker compose logs -f frontend
  ```

## 🚀 Production Deployment

To run the application in production mode, you can use the production Docker Compose file:

```bash
docker compose -f docker-compose.prod.yaml up --build -d
```
This configuration uses optimized multi-stage Dockerfiles and serves the React frontend statically using **Nginx** on port `80`.

## 📜 License
This project is open-source. Feel free to use and modify the code as you wish.
