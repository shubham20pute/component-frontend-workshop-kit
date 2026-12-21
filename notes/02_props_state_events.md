# Step 2: Props, State, Events, Conditionals & Lists

## 1. Props (Passing Data Down)
* **Concept:** Props (short for *properties*) are arguments passed from a **Parent** component to a **Child** component—just like HTML attributes.
* **Rule:** Props are **read-only** (immutable) inside the child component.

```jsx
// Parent passes props:
<EventCard title="CodeSprint Hackathon" category="Coding" fee={500} />

// Child receives props via destructuring:
function EventCard({ title, category, fee }) {
  return (
    <div className="card">
      <h5>{title}</h5>
      <p>{category} - ₹{fee}</p>
    </div>
  );
}
```

---

## 2. State (`useState` Hook)
* **Concept:** State is a component's **internal memory**. When state changes, React automatically re-renders (updates) the UI on screen.
* **Props vs. State:**
  * **Props:** Passed *into* a component (like function parameters).
  * **State:** Managed *inside* a component (like local variables that trigger UI updates).

```jsx
import { useState } from "react";

const [selectedCategory, setSelectedCategory] = useState("All");
```

---

## 3. Events (`onClick`, `onChange`, `onSubmit`)
* React uses camelCase event names and passes a JavaScript function instead of a string:
  * HTML: `<button onclick="handleClick()">`
  * React: `<button onClick={handleClick}>`

---

## 4. Lists (`.map()`) & Conditional Rendering (`&&`, `? :`)
* **Rendering Lists:** Use JavaScript's `.map()` to turn an array of data into an array of JSX components. Always include a unique `key` prop.
```jsx
{events.map((event) => (
  <EventCard key={event.id} title={event.title} fee={event.fee} />
))}
```
* **Conditional Rendering:**
  * Ternary (`? :`): `{registrations.length === 0 ? <p>No signups yet</p> : <List />}`
  * Logical AND (`&&`): `{isRegistered && <div className="alert alert-success">Confirmed!</div>}`
