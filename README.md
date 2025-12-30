# 🛒 Product CRUD API

A RESTful API for managing products built with Node.js and Express.js. This API provides full CRUD (Create, Read, Update, Delete) operations for product management with in-memory storage.

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Error Handling](#error-handling)
- [Limitations](#limitations)
- [License](#license)

## Features

- ✅ Create new products
- ✅ Retrieve all products
- ✅ Retrieve a product by ID
- ✅ Update existing products
- ✅ Delete products
- ✅ Input validation and error handling
- ✅ Duplicate product name prevention

## Technologies

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **RESTful API** - Standard API architecture

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
  - Download from: [https://nodejs.org](https://nodejs.org)
- **npm** (comes bundled with Node.js)

Verify your installation:

```bash
node -v
npm -v
```

## Installation

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd week_6
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

## Running the Application

Start the server:

```bash
node product.js
```

You should see the following message:

```
Server running on port 3000
```

The API will be available at:

```
http://localhost:3000
```

## API Documentation

### Base URL

```
http://localhost:3000
```

### Endpoints

#### Create a Product

Creates a new product with a unique name.

**Endpoint:** `POST /products`

**Request Body:**
```json
{
  "name": "Laptop",
  "price": 1500
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "name": "Laptop",
  "price": 1500
}
```

**Error Responses:**
- `400 Bad Request` - Invalid product data (missing name, invalid price, or negative price)
- `400 Bad Request` - Product with this name already exists

---

#### Get All Products

Retrieves a list of all products.

**Endpoint:** `GET /products`

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "price": 1500
  },
  {
    "id": 2,
    "name": "Mouse",
    "price": 25
  }
]
```

---

#### Get Product by ID

Retrieves a specific product by its ID.

**Endpoint:** `GET /products/:id`

**URL Parameters:**
- `id` (integer) - The unique identifier of the product

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Laptop",
  "price": 1500
}
```

**Error Responses:**
- `404 Not Found` - Product not found

---

#### Update a Product

Updates an existing product. Both fields are optional; only provided fields will be updated.

**Endpoint:** `PUT /products/:id`

**URL Parameters:**
- `id` (integer) - The unique identifier of the product

**Request Body:**
```json
{
  "name": "Gaming Laptop",
  "price": 1800
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Gaming Laptop",
  "price": 1800
}
```

**Error Responses:**
- `404 Not Found` - Product not found
- `400 Bad Request` - Invalid price (not a number or negative)
- `400 Bad Request` - Product with this name already exists (if updating name)

---

#### Delete a Product

Deletes a product by its ID.

**Endpoint:** `DELETE /products/:id`

**URL Parameters:**
- `id` (integer) - The unique identifier of the product

**Response:** `204 No Content`

**Error Responses:**
- `404 Not Found` - Product not found

---

### Data Model

**Product Object:**
```json
{
  "id": 1,
  "name": "Laptop",
  "price": 1500
}
```

**Field Descriptions:**
- `id` (integer, auto-generated) - Unique identifier for the product
- `name` (string, required) - Product name (must be unique)
- `price` (number, required) - Product price (must be non-negative)

## Testing

### Using PowerShell (Windows)

**Create a Product:**
```powershell
Invoke-RestMethod `
  -Method POST `
  -Uri http://localhost:3000/products `
  -ContentType "application/json" `
  -Body (@{
      name  = "Laptop"
      price = 1500
  } | ConvertTo-Json)
```

**Get All Products:**
```powershell
Invoke-RestMethod http://localhost:3000/products
```

**Get Product by ID:**
```powershell
Invoke-RestMethod http://localhost:3000/products/1
```

**Update a Product:**
```powershell
Invoke-RestMethod `
  -Method PUT `
  -Uri http://localhost:3000/products/1 `
  -ContentType "application/json" `
  -Body (@{
      price = 1400
  } | ConvertTo-Json)
```

**Delete a Product:**
```powershell
Invoke-RestMethod `
  -Method DELETE `
  -Uri http://localhost:3000/products/1
```

### Using cURL

**Create a Product:**
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","price":1500}'
```

**Get All Products:**
```bash
curl http://localhost:3000/products
```

**Get Product by ID:**
```bash
curl http://localhost:3000/products/1
```

**Update a Product:**
```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Gaming Laptop","price":1800}'
```

**Delete a Product:**
```bash
curl -X DELETE http://localhost:3000/products/1
```

## Project Structure

```
week_6/
│
├── product.js          # Main application file with API routes
├── package.json        # Project dependencies and metadata
├── package-lock.json   # Dependency lock file
├── node_modules/       # Installed dependencies (generated)
└── README.md          # Project documentation
```

## Error Handling

The API implements comprehensive error handling:

- **400 Bad Request** - Invalid input data or validation errors
- **404 Not Found** - Resource not found
- **201 Created** - Resource successfully created
- **204 No Content** - Resource successfully deleted

All error responses include descriptive messages to help with debugging.

## Limitations

- **In-Memory Storage**: Products are stored in memory and will be lost when the server restarts. This is suitable for development and testing purposes only.
- **No Persistence**: For production use, consider integrating a database (MongoDB, PostgreSQL, MySQL, etc.).
- **No Authentication**: The API currently has no authentication or authorization mechanisms.
- **Single Server**: Not designed for distributed or clustered deployments without additional configuration.

## License

This project is licensed under the ISC License.

---

**Note:** This API is designed for learning and development purposes. For production use, consider adding database persistence, authentication, rate limiting, and additional security measures.
