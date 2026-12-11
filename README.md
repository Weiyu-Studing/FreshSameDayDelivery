# Fresh Market -- Fresh Grocery E-Commerce Project

## Project Overview

Fresh Market is an online fresh grocery delivery system built with
**ASP.NET Core Web API** and **React**.

The system includes user registration and login, role-based access for
administrators and regular customers, product management, category
management, product image uploads, shipping address management, a
shopping cart, and order placement. It uses **JWT authentication**,
**Entity Framework Core**, **SQLite**, and **Docker** for one-command
deployment.

## Technology Stack

-   **Backend:** ASP.NET Core 8, Entity Framework Core, SQLite, JWT
-   **Frontend:** React, Axios
-   **Deployment:** Docker, Docker Compose

## Project Structure

``` text
FreshSameDayDelivery/
├── Backend/              # ASP.NET Core backend API
├── Frontend/             # React frontend application
├── docker-compose.yml
├── .env                  # Environment variables (JwtKey, CorsOrigin)
└── README.md
```

## Prerequisites

-   Install Docker Desktop.
-   The project uses the following ports:
    -   `5000`: Backend API
    -   `80`: React frontend

## How to Run the Project

### 1. Create the `.env` File

In the project root directory, create a `.env` file with the following
example configuration:

``` ini
JwtKey=MY_SUPER_SECRET_KEY_1234567890123456
```

### 2. Build and Start the Containers

Run the following commands from the project root directory:

``` bash
docker compose down
docker compose build --no-cache
docker compose up
```

### 3. Open the Application

-   **Frontend:** http://localhost
-   **Backend API:** http://localhost:5000

## User Roles and Permissions

-   **Administrator:** The administrator account is hardcoded in the
    login endpoint. After logging in, the administrator can add, update,
    and delete products.
-   **Regular Customer:** After logging in, a customer can browse
    products, add items to the shopping cart, and place orders.
    Customers cannot see the product creation controls.
-   **Authentication:** All API endpoints use JWT Bearer authentication.

## Database

-   The project uses SQLite.
-   Database migrations are applied automatically when the application
    starts.
-   **Database file:** `FreshDb.db`

## CORS Configuration

The backend allows requests from the following frontend origins:

-   `http://localhost`
-   `http://localhost:80`

The configuration supports requests with authentication credentials for
frontend JWT-based API calls.

## Features

-   [x] User registration and login
-   [x] JWT authentication and role-based authorization
-   [x] Product category management
-   [x] Product image uploads and display
-   [x] Customer shipping address management
-   [x] Shopping cart
-   [x] Order creation
-   [x] Administrator-only management features (regular customers cannot
    see product creation controls)

## Stop the Project

To stop the containers, run:

``` bash
docker compose down
```

## Notes

-   This configuration is intended for development and demonstration
    purposes. The JWT secret and CORS settings should be updated and
    secured before production use.
-   Uploaded images are stored in the backend's `wwwroot` static files
    directory.
-   If you encounter a CORS error, check the allowed frontend origins in
    `Program.cs`.
