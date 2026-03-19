# HalleyX Dashboard - Full Stack Integration

This project now includes a Node.js/Express backend with MongoDB storage.

## Prerequisites
- **Node.js**: Installed on your system.
- **MongoDB**: Installed and running locally at `mongodb://localhost:27017`.

## Getting Started

### 1. Start the Backend
Open a new terminal and run:
```bash
cd backend
npm start
```
The server will start on `http://localhost:5000`.

### 2. Start the Frontend
In another terminal (if not already running):
```bash
cd frontend
npm start
```

### 3. Verify Persistence
- Add a widget in the **Configure Dashboard** page.
- Create an order in the **Table** page.
- Refresh your browser; your data will now persist!

## API Structure
- `GET /api/widgets`: Fetch all widgets.
- `POST /api/widgets/sync`: Sync dashboard layout.
- `GET /api/orders`: Fetch all orders.
- `POST /api/orders`: Create a new order.
- `PUT /api/orders/:id`: Update an order.
- `DELETE /api/orders/:id`: Delete an order.
