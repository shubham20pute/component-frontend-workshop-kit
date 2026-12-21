import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import RegistrationsPage from './pages/RegistrationsPage.jsx';
import EventDetailsPage from './pages/EventDetailsPage.jsx';

const INITIAL_EVENTS = [
  {
    id: 1,
    title: 'CodeSprint Hackathon',
    category: 'Coding',
    fee: 500,
    venue: 'Computer Lab 1',
    description: 'Build a working full-stack prototype in 24 hours with your team.',
  },
  {
    id: 2,
    title: 'RoboWars Arena',
    category: 'Robotics',
    fee: 800,
    venue: 'Central Courtyard',
    description: 'Design and battle custom remote-controlled bots in a knockout arena.',
  },
  {
    id: 3,
    title: 'UI/UX Design Jam',
    category: 'Design',
    fee: 200,
    venue: 'Seminar Hall B',
    description: 'Craft intuitive mobile app wireframes and interactive prototypes in 4 hours.',
  },
  {
    id: 4,
    title: 'AI Prompt & Build Challenge',
    category: 'Coding',
    fee: 300,
    venue: 'Innovation Center',
    description: 'Solve real-world automation problems using modern AI workflows.',
  },
];

const INITIAL_REGISTRATIONS = [
  { id: 101, fullName: 'Aarav Patel', email: 'aarav@example.com', college: 'KK Wagh College', eventTitle: 'CodeSprint Hackathon' },
  { id: 102, fullName: 'Sneha Kulkarni', email: 'sneha@example.com', college: 'MET Bhujbal', eventTitle: 'RoboWars Arena' },
];

export default function App() {
  const [events] = useState(INITIAL_EVENTS);
  const [registrations, setRegistrations] = useState(INITIAL_REGISTRATIONS);

  // Callback passed to RegistrationForm to add new entries into App state
  const handleAddRegistration = (newEntry) => {
    setRegistrations((prev) => [
      { id: Date.now(), ...newEntry },
      ...prev,
    ]);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Reusable Navbar receives live registration count via props */}
      <Navbar registrationCount={registrations.length} />

      <main className="flex-grow-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                events={events}
                onRegister={handleAddRegistration}
              />
            }
          />
          <Route
            path="/events/:id"
            element={<EventDetailsPage events={events} />}
          />
          <Route
            path="/registrations"
            element={<RegistrationsPage registrations={registrations} />}
          />
        </Routes>
      </main>

      <footer className="bg-dark text-white text-center py-3 mt-5">
        <small>&copy; 2026 TechFest Workshop &bull; Built with React Components</small>
      </footer>
    </div>
  );
}
