# Step 3: Forms, Validation, Routing & API Integration

## 1. Controlled Forms & Basic Validation
* **Controlled Input:** React state is the "single source of truth" for every `<input>`.
  * `value={fullName}` displays the state.
  * `onChange={(e) => setFullName(e.target.value)}` updates the state on every keystroke.
* **Form Submission & Validation:**
  * Always call `e.preventDefault()` inside `onSubmit` so the browser doesn't refresh the page and wipe out your React state!
  * Check rules (e.g., empty name, missing `@` in email) before saving.

---

## 2. Client-Side Routing (`react-router-dom`)
* **Concept:** In a Single Page Application (SPA), clicking a link swaps components instantly without downloading a new HTML page from the server.
* **Key Components:**
  * `<BrowserRouter>`: Wraps the entire app.
  * `<Routes>` & `<Route path="/registrations" element={<RegistrationsPage />} />`: Maps URL paths to page components.
  * `<Link to="/registrations">`: Replaces `<a href="...">` so navigation doesn't reload the page.

---

## 3. API Integration Overview (`fetch` + `useEffect`)
* **Concept:** Real applications load data from a backend server or REST API (like our SQL database from Module 2!).
* **`useEffect` Hook:** Runs side effects (like fetching API data) when the component first mounts on screen.

```jsx
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users?_limit=4")
    .then((res) => res.json())
    .then((data) => setSpeakers(data));
}, []); // Empty array [] means run once when component loads
```
