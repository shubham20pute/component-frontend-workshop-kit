# Step 1: Component-Based Architecture & Project Workflow

## 1. Why Component-Based Development?
* **The Old Way (Static HTML):** If you have 5 HTML pages and want to change a link in the Navbar, you have to edit 5 separate files.
* **The Component Way (React):** You build the `<Navbar />` **once** as an independent, self-contained block (combining HTML markup, CSS styling, and JS logic) and reuse it everywhere.
* **Analogy:** Think of **LEGO bricks**. Instead of carving a house out of one giant block of wood, you snap together small reusable bricks (`Navbar`, `EventCard`, `RegistrationForm`).

---

## 2. Project Structure & Development Workflow
When you scaffold a modern React app using **Vite** (`npm create vite@latest`), here is what matters:

```text
college-event-app/
├── index.html          # Single HTML shell with <div id="root"></div>
├── package.json        # Lists installed packages (react, react-router-dom)
└── src/
    ├── main.jsx        # Entry point: mounts <App /> inside #root
    ├── App.jsx         # Root component holding routes and shared layout
    ├── components/     # Reusable UI pieces (Navbar, EventCard, Form)
    └── pages/          # Full screen views assembled from components
```

### Development Workflow
1. **Break the UI into boxes:** Identify repeating elements (cards, buttons, headers).
2. **Build static components first:** Create `.jsx` files returning JSX (HTML-like syntax inside JavaScript).
3. **Add Props:** Pass different data into the same component (`title="RoboWars"`).
4. **Add State:** Make components remember user interactions (form inputs, filters, live lists).
5. **Connect Routing & APIs:** Navigate between pages without full browser reloads and fetch live data.
