# Express Playground

A simple Express.js CRUD API with MongoDB for testing purposes.

## Project Structure

```
├── index.js              # Entry point
├── config/
│   └── db.js             # MongoDB connection
├── controllers/
│   └── userController.js # Request handlers
├── models/
│   └── userModel.js      # Mongoose schema
├── routes/
│   └── userRoutes.js     # API routes
```

## Setup

```bash
npm install
```

## Run

```bash
# Development (with auto-reload)
npx nodemon index.js

# Production
node index.js
```

## API Endpoints

| Method | Endpoint     | Description    |
|--------|--------------|----------------|
| GET    | /users       | Get all users  |
| GET    | /users/:id   | Get user by ID |
| POST   | /users       | Create user    |
| PUT    | /users/:id   | Update user    |
| DELETE | /users/:id   | Delete user    |

## Example Request

```json
POST /users
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25
}
```

## Requirements

- Node.js
- MongoDB running on `localhost:27017`
