const express = require('express');
const routes = require('./routes')
const cors = require('cors');
const authenticateUser = require('./middlewares/UserAuth')
const usersRoutes = require('./routes/user');

const app = express();

app.use(
    cors({
        origin: 'http://localhost:3000', // Replace with your frontend's origin
        credentials: true, // Allow cookies and authorization headers
    })
); // Enable CORS for all routes

// Middleware
app.use(express.json()); // For parsing JSON
app.use(express.urlencoded({ extended: true })); // For parsing form data

// Routes
app.use("/api/user", usersRoutes)
app.use('/api',
    // authenticateUser,
    routes);

module.exports = app;