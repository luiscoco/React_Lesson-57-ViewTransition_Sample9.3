# React 19.2.1 ViewTransition Name Collision Demo

This Vite + React 19.2.1 project demonstrates the difference between
using a non-unique `name` for `ViewTransition` (bad) and unique names (good).

## Features

- Shows a bad vs good implementation side by side, using `ViewTransition` to animate items.
- Highlights why `name` values must be unique per element to avoid transition conflicts.
- Minimal, focused code so you can copy/paste the patterns into your own app.

### Bad: Non-unique transition name

```jsx
// src/NameCollisionBad.jsx
function ItemBad() {
  // All instances share the same name -> collisions
  return (
    <ViewTransition name="item">
      <div className="item">Item with non-unique name</div>
    </ViewTransition>
  );
}
```

### Good: Unique transition names

```jsx
// src/NameCollisionGood.jsx
function ItemGood({ id }) {
  // Each item uses a unique name -> no collisions
  return (
    <ViewTransition name={`item-${id}`}>
      <div className="item">Item {id}</div>
    </ViewTransition>
  );
}
```

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser (typically `http://localhost:5173/`).
