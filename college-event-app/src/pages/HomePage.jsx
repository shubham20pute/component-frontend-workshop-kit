import { useState } from 'react';
import EventCard from '../components/EventCard.jsx';
import RegistrationForm from '../components/RegistrationForm.jsx';

export default function HomePage({ events, onRegister }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [preselectedEvent, setPreselectedEvent] = useState('');

  const categories = ['All', 'Coding', 'Robotics', 'Design'];

  // Filter events dynamically based on selected state
  const filteredEvents =
    selectedCategory === 'All'
      ? events
      : events.filter((ev) => ev.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <header className="bg-dark text-white text-center py-5 mb-5">
        <div className="container">
          <span className="badge bg-primary mb-2">Component-Based Frontend</span>
          <h1 className="display-5 fw-bold">TechFest 2026 Event Portal</h1>
          <p className="lead text-light mb-0">
            Explore tracks, filter by category, and register in real time.
          </p>
        </div>
      </header>

      <div className="container">
        {/* Category Filter Buttons (Events & State) */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
          <h3 className="fw-bold mb-0">Featured Tracks</h3>
          <div className="btn-group">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${
                  selectedCategory === cat ? 'btn-primary' : 'btn-outline-primary'
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic List Rendering (.map) */}
        <div className="row g-4 mb-5">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSelectEvent={(title) => setPreselectedEvent(title)}
            />
          ))}
        </div>

        {/* Controlled Registration Form */}
        <RegistrationForm
          events={events}
          preselectedEvent={preselectedEvent}
          onRegister={onRegister}
        />
      </div>
    </div>
  );
}
