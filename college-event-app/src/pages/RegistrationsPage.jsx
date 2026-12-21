import { useState, useEffect } from 'react';

export default function RegistrationsPage({ registrations }) {
  const [speakers, setSpeakers] = useState([]);
  const [loading, setLoading] = useState(true);

  // API Integration Example using fetch() + useEffect()
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users?_limit=3')
      .then((res) => res.json())
      .then((data) => {
        setSpeakers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="container my-5">
      {/* Section 1: Live State List of Registered Students */}
      <h3 className="fw-bold mb-3">
        Registered Students ({registrations.length})
      </h3>

      {registrations.length === 0 ? (
        <div className="alert alert-info">No registrations yet.</div>
      ) : (
        <div className="table-responsive mb-5">
          <table className="table table-striped bg-white shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>College</th>
                <th>Event Track</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg.id}>
                  <td className="fw-semibold">{reg.fullName}</td>
                  <td>{reg.email}</td>
                  <td>{reg.college}</td>
                  <td>
                    <span className="badge bg-success">{reg.eventTitle}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Section 2: External REST API Integration Demo */}
      <h4 className="fw-bold mb-3">Keynote Speakers (Loaded via REST API)</h4>
      {loading ? (
        <p className="text-muted">Loading speakers from API...</p>
      ) : (
        <div className="row g-3">
          {speakers.map((speaker) => (
            <div className="col-md-4" key={speaker.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h6 className="fw-bold mb-1">{speaker.name}</h6>
                  <p className="text-muted small mb-1">{speaker.company.name}</p>
                  <span className="badge bg-light text-dark border">
                    {speaker.email}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
