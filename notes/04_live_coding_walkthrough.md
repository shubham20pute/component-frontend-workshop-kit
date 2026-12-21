# Trainer Live-Coding Guide (College Event App)

Follow this 45-minute sequence during your live practical session:

1. **Inspect `src/App.jsx` (5 mins):** Show how `<Navbar />` stays fixed at the top while `<Routes>` swaps `<HomePage />`, `<EventDetailsPage />`, and `<RegistrationsPage />`.
2. **Walk through `src/components/EventCard.jsx` (10 mins):** Demonstrate how one component renders all 4 TechFest events cleanly using `props` (`title`, `category`, `fee`).
3. **Demonstrate State & Filtering in `src/pages/HomePage.jsx` (10 mins):** Click the category buttons (`All`, `Coding`, `Robotics`, `Design`) to show `useState` + `.filter()` + `.map()` updating the grid live.
4. **Test Form Validation & State Lifting in `src/components/RegistrationForm.jsx` (10 mins):**
   * Try submitting an empty form to trigger validation alerts.
   * Submit a valid student registration and navigate to `/registrations` to see the new attendee added to the live state list.
5. **Show API Integration in `src/pages/RegistrationsPage.jsx` (10 mins):** Point out the Guest Speakers section loaded asynchronously via `useEffect` + `fetch()`.
