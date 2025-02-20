
require('dotenv').config();
const { connectToDatabase } = require('./db/conn.js')
// const express = require('express');
const app = require('./app');

// Start the server
const startServer = (port) => {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
};

// Initialize database and then start the server
const startApp = async () => {
  await connectToDatabase();
  const PORT = process.env.PORT || 5000;
  startServer(PORT);
};

// Run the application
startApp();
