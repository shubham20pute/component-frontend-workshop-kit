import { useParams, Link } from 'react-router-dom';

// Demonstrates Dynamic URL Parameters (:id)
export default function EventDetailsPage({ events }) {
  const { id } = useParams();
  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <div className="container my-5 text-center">
        <h3>Event Not Found</h3>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="card shadow-sm border-0 p-4">
        <span className="badge bg-primary align-self-start mb-2">
          {event.category}
        </span>
        <h2 className="fw-bold">{event.title}</h2>
        <p className="lead text-muted">{event.description}</p>
        <hr />
        <p className="mb-1">
          <strong>Venue:</strong> {event.venue}
        </p>
        <p className="mb-4">
          <strong>Entry Fee:</strong> ₹{event.fee}
        </p>
        <div>
          <Link to="/" className="btn btn-outline-dark">
            &larr; Back to All Events
          </Link>
        </div>
      </div>
    </div>
  );
}
