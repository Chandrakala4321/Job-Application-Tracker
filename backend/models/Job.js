/*
 * Job Application Model for MERN Stack Job Application Tracker
 * 
 * This module defines a Mongoose schema and model for tracking job applications.
 * It includes validation rules for each field and enables timestamps
 * for tracking creation and update times.
 */

// Import mongoose module for MongoDB object modeling
const mongoose = require('mongoose');

// Define the Job schema with field validation and configuration
const JobSchema = new mongoose.Schema(
  {
    // Company name - required, must be trimmed of whitespace
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true
    },

    // Job role/position title - required, must be trimmed of whitespace
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true
    },

    // Job location (city, state, or remote)
    location: {
      type: String,
      trim: true
    },

    // Type of job position
    jobType: {
      type: String,
      enum: {
        values: ['Internship', 'Full-time', 'Part-time', 'Contract'],
        message: '{VALUE} is not a valid job type. Allowed values: Internship, Full-time, Part-time, Contract'
      }
    },

    // Application status with predefined enum values
    status: {
      type: String,
      enum: {
        values: ['Applied', 'Interview', 'Offered', 'Rejected'],
        message: '{VALUE} is not a valid status. Allowed values: Applied, Interview, Offered, Rejected'
      },
      default: 'Applied' // Default status when a new application is created
    },

    // Date when the application was submitted
    appliedDate: {
      type: Date,
      default: Date.now // Automatically set to current date/time when created
    },

    // Optional link to the job posting
    jobLink: {
      type: String,
      trim: true
    },

    // Additional notes about the application
    notes: {
      type: String,
      trim: true
    }
  },
  {
    // Enable automatic timestamps: createdAt and updatedAt
    timestamps: true
  }
);

// Create and export the Mongoose model named 'Job'
// This model is compiled from the schema and provides CRUD operations
module.exports = mongoose.model('Job', JobSchema);

/// END OF MODULE