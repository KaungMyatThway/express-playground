const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');

// Connect to MongoDB
connectDB();

// Create an instance of an Express application
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/users', userRoutes);

// Root route
app.get('/', (req, res) => {
  res.status(200).send('Welcome to the API');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
