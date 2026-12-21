import { Link } from 'react-router-dom';

// Reusable UI Component receiving data via Props
export default function EventCard({ event, onSelectEvent }) {
  return (
    <div className="col-12 col-md-6 col-lg-3">
      <div className="card h-100 shadow-sm border-0">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="badge bg-primary">{event.category}</span>
            <span className="fw-bold text-success">₹{event.fee}</span>
          </div>

          <h5 className="card-title fw-bold">{event.title}</h5>
          <p className="card-text text-muted small flex-grow-1">
            {event.description}
          </p>

          <div className="d-flex gap-2 mt-3">
            <Link
              to={`/events/${event.id}`}
              className="btn btn-outline-secondary btn-sm w-50"
            >
              Details
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-sm w-50"
              onClick={() => onSelectEvent(event.title)}
            >
              Select
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
