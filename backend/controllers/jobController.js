/*
 * Job Application Controller for MERN Stack Job Application Tracker
 * 
 * This module contains CRUD controller functions for job applications.
 * Functions use async/await with try/catch for database operations.
 */

// Import mongoose module for MongoDB operations and ObjectId checks
const mongoose = require('mongoose');

// Import Job model
const Job = require('../models/Job');

/**
 * CREATE a new job application
 * POST /api/jobs
 */
exports.createJob = async (req, res) => {
  try {
    // Extract data from request body
    const { company, jobRole, location, jobType, status, appliedDate, jobLink, notes } = req.body;

    // Create new job document with required fields
    const job = new Job({
      company,
      jobRole,
      location,
      jobType,
      status, // Defaults to 'Applied' via the schema when not provided
      appliedDate,
      jobLink,
      notes
    });

    // Save to database
    const savedJob = await job.save();

    // Return success response
    res.status(201).json({
      success: true,
      data: savedJob
    });
  } catch (error) {
    // Handle validation errors and other issues
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: Object.values(error.errors).map(e => e.message)
      });
    }
    
    console.error('Error creating job:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to create job application'
    });
  }
};

/**
 * READ all job applications (newest first)
 * GET /api/jobs
 */
exports.getAllJobs = async (req, res) => {
  try {
    // Find all jobs sorted by createdAt (newest first)
    const jobs = await Job.find().sort({ createdAt: -1 });

    // Return success response
    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (error) {
    console.error('Error retrieving jobs:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve job applications'
    });
  }
};

/**
 * READ a specific job application
 * GET /api/jobs/:id
 */
exports.getJobById = async (req, res) => {
  try {
    // Validate ObjectId using mongoose.isObjectIdOrHexString
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID format'
      });
    }

    // Find job by ID
    const job = await Job.findById(req.params.id);

    // Check if job exists
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found'
      });
    }

    // Return success response
    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    console.error('Error retrieving job:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve job application'
    });
  }
};

/**
 * UPDATE an existing job application
 * PUT /api/jobs/:id
 */
exports.updateJob = async (req, res) => {
  try {
    // Validate ObjectId using mongoose.isObjectIdOrHexString
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID format'
      });
    }

    // Find job by ID
    const job = await Job.findById(req.params.id);

    // Check if job exists
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found'
      });
    }

    // Extract update data from request body
    const { company, jobRole, location, jobType, status, appliedDate, jobLink, notes } = req.body;

    // Update job fields if provided
    if (company !== undefined) job.company = company;
    if (jobRole !== undefined) job.jobRole = jobRole;
    if (location !== undefined) job.location = location;
    if (jobType !== undefined) job.jobType = jobType;
    if (status !== undefined) job.status = status;
    if (appliedDate !== undefined) job.appliedDate = appliedDate;
    if (jobLink !== undefined) job.jobLink = jobLink;
    if (notes !== undefined) job.notes = notes;

    // Save updated job (Mongoose validates document on save)
    const updatedJob = await job.save();

    // Return success response
    res.status(200).json({
      success: true,
      data: updatedJob
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: Object.values(error.errors).map(e => e.message)
      });
    }
    
    console.error('Error updating job:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to update job application'
    });
  }
};

/**
 * DELETE a job application
 * DELETE /api/jobs/:id
 */
exports.deleteJob = async (req, res) => {
  try {
    // Validate ObjectId using mongoose.isObjectIdOrHexString
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID format'
      });
    }

    // Find job by ID
    const job = await Job.findById(req.params.id);

    // Check if job exists
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found'
      });
    }

    // Delete job
    await job.deleteOne();

    // Return success response
    res.status(200).json({
      success: true,
      message: 'Job application deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting job:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to delete job application'
    });
  }
};