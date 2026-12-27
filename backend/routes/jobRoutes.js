/*
 * Job Application Routes for MERN Stack Job Application Tracker
 * 
 * This module defines Express routes for job application CRUD operations.
 * All routes are mounted under /api/jobs in server.js.
 */

// Import express module
const express = require('express');

// Import controller functions
const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
} = require('../controllers/jobController');

// Create router instance
const router = express.Router();

// POST /api/jobs - Create a new job application
router.post('/', createJob);

// GET /api/jobs - Retrieve all job applications (newest first)
router.get('/', getAllJobs);

// GET /api/jobs/:id - Retrieve a specific job application
router.get('/:id', getJobById);

// PUT /api/jobs/:id - Update an existing job application
router.put('/:id', updateJob);

// DELETE /api/jobs/:id - Delete a job application
router.delete('/:id', deleteJob);

// Export router
module.exports = router;