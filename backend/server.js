// backend/server.js
// Basic Express.js server (CommonJS).

// Load environment variables from a .env file, if present.
// Values already present in the environment take precedence.
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const jobRoutes = require('./routes/jobRoutes');

// Create the Express application.
const app = express();

// Use PORT from the environment if set, otherwise default to 5000.
const PORT = process.env.PORT || 5000;

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------

// Enable Cross-Origin Resource Sharing (CORS) for all routes.
app.use(cors());

// Parse incoming requests with JSON bodies (and keep URL-encoded bodies
// working as well, since the API may receive form data later).
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

// GET / — health/success route.
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running and healthy.'
  });
});

// Job application CRUD routes mounted under /api/jobs.
app.use('/api/jobs', jobRoutes);

// Simple catch-all for unknown routes (404 handling).
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.'
  });
});

// ---------------------------------------------------------------------------
// Error handling middleware
// Any error passed to next(err) by a route or middleware lands here.
// ---------------------------------------------------------------------------
app.use((err, req, res, next) => {
  // Include the message only in development; avoid leaking internals in production.
  const message = process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message;

  // Log the error for debugging.
  console.error('Unhandled error:', err);

  // Respond with a 500 status and the error details.
  res.status(500).json({
    success: false,
    message: message
  });
});

// Start the server on the configured port, but only when this file is
// executed directly (not when it is required as a module).
if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  });
}

// Export the app so it can be imported by tests later (optional).
module.exports = app;
