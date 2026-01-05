# Viewport Grid - Frontend Technical Assessment

This project is a single-page React application built as part of a frontend technical assessment.
It renders a configurable grid of viewports that resize responsively and display their current dimensions.

This solution is built with React, TypeScript, and Sass, using no additional runtime dependencies beyond those provided in the starter template.

---

## Features

- Fixed sidebar with numeric inputs for configuring rows and columns (range 1-10).
- Sidebar can be collapsed and expanded.
- Responsive grid layout using CSS Grid.
- Each grid cell renders an independent viewport instance.
- Viewports display:
  - A stable unique identifier.
  - Live width × height measurements.
- Layout responds smoothly to browser resizing and sidebar toggling.
- Unit tests covering key behaviour.

---

## Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

The application will be available at http://localhost:3000

---

## Usage

- Use the **Rows** and **Columns** inputs in the sidebar to configure the grid (values are clamped between 1 and 10).
- Collapse or expand the sidebar using the toggle button.
- Resize the browser window to see viewport dimensions update in real time.

---

## Testing

Run the test suite with:

```bash
npm test
```

Tests cover:
- Sidebar input clamping and collapse/expand behaviour.
- Correct rendering of grid viewports.
- Stability of viewport identifiers when the grid changes.

---

## Implementation Notes
- **Layout:** CSS Flexbox is used for the overall layout, with CSS Grid handling the viewport grid.
- **Viewport sizing:** Each viewport measures itself using the native ```ResizeObserver``` API.
- **Stable identifiers:** Viewport IDs are generated once per grid position and preserved across re-renders using ```useRef```.
- **Accessibility:** Inputs are correctly labelled and interactive elements expose appropriate ARIA attributes.
- **Browser support:** Designed to work in the latest versions of Chrome, Firefox and Edge.
