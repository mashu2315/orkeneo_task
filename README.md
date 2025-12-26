# Orkeneo Task - Full Stack Application

A full-stack module that mimics how Orkeneo processes data: **Data Ingestion → API → Database → Dashboard Insights**

## Tech Stack

- **Frontend**: React.js with React Router
- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **APIs**: REST
- **Charting**: Recharts (for visualization)

## Project Structure

```
orkeneo_task/
├── backend/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── restaurantController.js
│   │   └── salesController.js
│   ├── database/
│   │   └── schema.sql
│   ├── middlewares/
│   │   └── errorHandlers.js   # Error handling middleware
│   ├── models/
│   │   ├── restaurantModel.js
│   │   └── salesModel.js
│   ├── routes/
│   │   ├── restaurantRoute.js
│   │   └── salesRoute.js
│   ├── index.js               # Express server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AddSales.js    # Add Sales form component
    │   │   ├── Dashboard.js   # Dashboard with insights
    │   │   ├── CreateRestaurant.js   # Dashboard with insights
    │   │   └── Navigation.js  # Navigation component
    │   ├── services/
    │   │   └── api.js         # API service layer
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Database Schema

### Tables

1. **restaurants**
   - `id` (VARCHAR(36), UUID, PRIMARY KEY)
   - `name` (VARCHAR(255), NOT NULL)
   - `created_at` (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

2. **daily_sales**
   - `id` (VARCHAR(36), UUID, PRIMARY KEY)
   - `restaurant_id` (VARCHAR(36), FOREIGN KEY → restaurants.id)
   - `date` (DATE, NOT NULL)
   - `item_name` (VARCHAR(255), NOT NULL)
   - `quantity_sold` (INT, NOT NULL)
   - `created_at` (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

## API Endpoints

### Restaurants

- **POST** `/restaurants`
  - Create a restaurant record
  - Body: `{ "name": "Restaurant Name" }`
  - Returns: `{ "id": "uuid", "name": "Restaurant Name" }`

### Sales

- **POST** `/sales`
  - Add a daily sales entry
  - Body:
    ```json
    {
      "restaurant_id": "uuid",
      "date": "YYYY-MM-DD",
      "item_name": "Item Name",
      "quantity_sold": 10
    }
    ```
  - Returns: `{ "message": "Sale added successfully" }`

- **GET** `/sales/summary?restaurant_id=uuid`
  - Get sales summary for a restaurant
  - Returns:
    ```json
    {
      "totalItems": 150,
      "topItems": [
        { "item_name": "Pizza", "qty": 50 },
        { "item_name": "Burger", "qty": 40 },
        { "item_name": "Pasta", "qty": 30 }
      ],
      "daysTracked": 7
    }
    ```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Backend Setup ###

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a .env file inside backend folder and add following variables:**
  
     ```bash
    SQL_USER=YOUR_USER_FOR_SQL
   SQL_PASS=YOUR_SQL_PASSWORD
   PORT=5000
   ```
 

4. **Configure database:**
   - Open `config/db.js`
   - Update the MySQL connection settings:
     ```javascript
     {
      host: "localhost",
      user: process.env.SQL_USER,
      password: process.env.SQL_PASS,
      database: "orkeneo",
     }
     ```

5. **Create database and tables:**
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   Or manually run the SQL commands from `database/schema.sql` in your MySQL client.


6. **Start the backend server:**

   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The app will open in your browser at `http://localhost:3000`

## Features

### 1. Add Sales Page
- Form to submit daily sales data
- Fields: Restaurant ID, Date, Item Name, Quantity Sold
- Client-side and server-side validation
- Success/error message feedback

### 2. Dashboard Page
- View sales insights for a restaurant
- Display metrics:
  - **Total items sold** - Sum of all quantities
  - **Days tracked** - Number of unique dates with sales data
  - **Top 3 selling items** - Ranked by total quantity sold
- **Bar chart visualization** - Visual representation of top selling items
- Responsive design

### 3. Error Handling
- Comprehensive error handling in backend
- MySQL error code handling
- User-friendly error messages
- Validation for all input fields

### 4. Code Organization
- **MVC-like structure** (Models, Controllers, Routes)
- Separation of concerns
- Reusable API service layer
- Clean component structure

## Usage Example

1. **Create a restaurant:**
   ```bash
   curl -X POST http://localhost:5000/restaurants \
     -H "Content-Type: application/json" \
     -d '{"name": "Pizza Palace"}'
   ```
   Save the returned `id` for use in sales entries.

2. **Add sales data:**
   - Navigate to `http://localhost:3000`
   - Fill in the form with the restaurant ID and sales data
   - Click "Add Sale"

3. **View dashboard:**
   - Navigate to `http://localhost:3000/dashboard`
   - Enter the restaurant ID
   - Click "Fetch Summary"
   - View the insights and chart

## Thought Process

### Backend Architecture

1. **Models Layer**: Database queries abstracted from business logic
   - `restaurantModel.js` - Restaurant-related database operations
   - `salesModel.js` - Sales-related database operations including aggregation queries

2. **Controllers Layer**: Business logic and request handling
   - Input validation
   - Error handling via try-catch
   - Response formatting

3. **Routes Layer**: API endpoint definitions
   - RESTful route structure
   - Route-to-controller mapping

4. **Middleware**: Error handling
   - Centralized error handler
   - MySQL-specific error code handling
   - Development vs production error responses

5. **Database Configuration**: Connection pooling for efficient database connections

### Frontend Architecture

1. **Component-based structure**: Reusable React components
   - `Navigation` - Shared navigation bar
   - `AddSales` - Sales entry form
   - `Dashboard` - Analytics dashboard

2. **API Service Layer**: Centralized API calls
   - Axios instance with base configuration
   - Organized API methods
   - Error handling at service level

3. **State Management**: React hooks (useState, useEffect)
   - Local component state for forms
   - Data fetching and loading states

4. **Routing**: React Router for navigation
   - Clean URL structure
   - Active route highlighting

### Key Design Decisions

1. **UUID for IDs**: Ensures uniqueness across distributed systems
2. **Foreign Key Constraints**: Data integrity at database level
3. **Input Validation**: Both client and server-side validation
4. **Error Handling**: Graceful error handling with user-friendly messages
5. **Chart Visualization**: Recharts library for clean, responsive charts
6. **Responsive Design**: Mobile-friendly UI

