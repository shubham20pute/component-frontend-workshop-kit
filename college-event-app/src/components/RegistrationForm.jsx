import { useState, useEffect } from 'react';

export default function RegistrationForm({ events, preselectedEvent, onRegister }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [eventTitle, setEventTitle] = useState(events[0]?.title || '');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Sync dropdown when user clicks "Select" on an EventCard
  useEffect(() => {
    if (preselectedEvent) {
      setEventTitle(preselectedEvent);
    }
  }, [preselectedEvent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Form Validation
    if (fullName.trim().length < 3) {
      setError('Please enter a valid full name (at least 3 characters).');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!college.trim()) {
      setError('College name is required.');
      return;
    }

    // Clear errors and pass data up to App state
    setError('');
    onRegister({ fullName, email, college, eventTitle });
    setSubmitted(true);

    // Reset text fields
    setFullName('');
    setEmail('');
    setCollege('');
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <h4 className="fw-bold mb-3">Quick Event Registration</h4>

        {/* Conditional Rendering for Validation Error */}
        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        {/* Conditional Rendering for Success Banner */}
        {submitted && !error && (
          <div className="alert alert-success py-2" role="alert">
            Registration saved! Check the <strong>Attendees</strong> tab in the navbar.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Rohan Deshmukh"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="rohan@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">College Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. MET Bhujbal Knowledge City"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Select Event Track</label>
              <select
                className="form-select"
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
              >
                {events.map((ev) => (
                  <option key={ev.id} value={ev.title}>
                    {ev.title} (₹{ev.fee})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <button type="submit" className="btn btn-primary px-4">
                Confirm Registration
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
