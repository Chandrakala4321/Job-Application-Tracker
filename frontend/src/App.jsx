
import { useState, useEffect, useRef } from 'react';
import './App.css';

const API_URL = 'http://127.0.0.1:5000/api/jobs';

const initialForm = {
  company: '',
  jobRole: '',
  location: '',
  jobType: 'Full-time',
  status: 'Applied',
  appliedDate: new Date().toISOString().slice(0, 10),
  jobLink: '',
  notes: ''
};

const statuses = ['Applied', 'Interview', 'Offered', 'Rejected'];
const jobTypes = ['Internship', 'Full-time', 'Part-time', 'Contract'];

async function apiRequest(url, options = {}) {
  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.errors?.join(', ') ||
      result.message ||
      'Something went wrong'
    );
  }

  return result;
}

function App() {
  const formRef = useRef(null);
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ ...initialForm });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Retrieve applications from MongoDB through the API
  async function fetchJobs() {
    try {
      setLoading(true);
      const result = await apiRequest(API_URL);
      setJobs(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    apiRequest(API_URL)
      .then(result => {
        if (active) {
          setJobs(result.data);
        }
      })
      .catch(err => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (showForm && formRef.current) {
      formRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, [showForm, editingId]);

  // Handle form input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // Reset the application form
  function resetForm() {
    setForm({
      ...initialForm,
      appliedDate: new Date().toISOString().slice(0, 10)
    });
    setEditingId(null);
    setShowForm(false);
  }

  // Create or update an application
  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!form.company.trim() || !form.jobRole.trim()) {
      setError('Company name and job role are required.');
      return;
    }

    try {
      setSaving(true);

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      await apiRequest(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      setMessage(
        editingId
          ? 'Application updated successfully!'
          : 'Application added successfully!'
      );

      resetForm();
      await fetchJobs();

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Load an existing application into the form
  function handleEdit(job) {
    setEditingId(job._id);

    setForm({
      company: job.company || '',
      jobRole: job.jobRole || '',
      location: job.location || '',
      jobType: job.jobType || 'Full-time',
      status: job.status || 'Applied',
      appliedDate: job.appliedDate
        ? job.appliedDate.slice(0, 10)
        : '',
      jobLink: job.jobLink || '',
      notes: job.notes || ''
    });

    setError('');
    setMessage('');
    setShowForm(true);
  }

  // Delete an application
  async function handleDelete(id) {
    if (!window.confirm('Delete this job application?')) {
      return;
    }

    try {
      setError('');
      setMessage('');

      await apiRequest(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (editingId === id) resetForm();

      setMessage('Application deleted successfully!');
      await fetchJobs();

    } catch (err) {
      setError(err.message);
    }
  }

  // Calculate dashboard statistics
  const stats = [
    { label: 'Total Applications', count: jobs.length },
    ...statuses.map(status => ({
      label: status,
      count: jobs.filter(job => job.status === status).length
    }))
  ];

  // Search and filter applications
  const filteredJobs = jobs.filter(job => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      job.company.toLowerCase().includes(query) ||
      job.jobRole.toLowerCase().includes(query);

    const matchesFilter =
      filter === 'All' || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>Job Application Tracker</h1>
          <p>Manage and track your career opportunities.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            resetForm();
            setError('');
            setMessage('');
            setShowForm(true);
          }}
        >
          + Add Application
        </button>
      </header>

      <section className="stats-grid">
        {stats.map(stat => (
          <div
            className={`stat-card ${stat.label.toLowerCase().replaceAll(' ', '-')}`}
            key={stat.label}
          >
            <p>{stat.label}</p>
            <h2>{stat.count}</h2>
          </div>
        ))}
      </section>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {message && (
        <div className="success-message" role="status">
          {message}
        </div>
      )}

      {showForm && (
        <section className="form-container" ref={formRef}>
          <h2>
            {editingId ? 'Edit Application' : 'Add Application'}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <label>
                Company Name *
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  required
                />
              </label>

              <label>
                Job Role *
                <input
                  name="jobRole"
                  value={form.jobRole}
                  onChange={handleChange}
                  placeholder="Enter job role"
                  required
                />
              </label>

              <label>
                Location
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Enter location"
                />
              </label>

              <label>
                Job Type
                <select
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                >
                  {jobTypes.map(type => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>

              <label>
                Application Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  {statuses.map(status => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>

              <label>
                Application Date
                <input
                  type="date"
                  name="appliedDate"
                  value={form.appliedDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="full-width">
                Job Link
                <input
                  type="url"
                  name="jobLink"
                  value={form.jobLink}
                  onChange={handleChange}
                  placeholder="https://example.com/job"
                />
              </label>

              <label className="full-width">
                Notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Interview details, reminders, etc."
                  rows="3"
                />
              </label>

            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="primary-btn"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Application'
                    : 'Save Application'}
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>
            </div>

          </form>
        </section>
      )}

      <section className="applications-container">

        <h2>My Applications</h2>

        <div className="filters">
          <input
            type="search"
            placeholder="Search company or job role..."
            aria-label="Search applications"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            aria-label="Filter by status"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {statuses.map(status => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="empty-state">Loading applications...</p>
        ) : filteredJobs.length === 0 ? (
          <p className="empty-state">
            {jobs.length === 0
              ? 'No applications yet. Add your first job!'
              : 'No matching applications found.'}
          </p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Location</th>
                  <th>Job Type</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map(job => (
                  <tr key={job._id}>
                    <td>{job.company}</td>
                    <td>{job.jobRole}</td>
                    <td>{job.location || '-'}</td>
                    <td>{job.jobType || '-'}</td>

                    <td>
                      <span
                        className={`status-badge ${(job.status || 'Applied').toLowerCase()}`}
                      >
                        {job.status || 'Applied'}
                      </span>
                    </td>

                    <td>
                      {job.appliedDate
                        ? job.appliedDate.slice(0, 10)
                        : '-'}
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(job)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(job._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>

      <footer>
        Job Application Tracker | MERN Stack Project
      </footer>

    </main>
  );
}

export default App;
