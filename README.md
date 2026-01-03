# Viewport Grid

## Task

Using the provided project template (based off create-react-app), create a single-page application that satisfies the following core requirements:

- Provide a fixed Sidebar with numeric inputs for `Rows` and `Columns`, each constrained to the range 1-10. The Sidebar must include a control to collapse or expand it.
- Render a uniform Grid that reflects the configured row and column counts, displaying a Viewport at every grid position.
- Ensure the Grid fills the available space, gives each Viewport equal sizing with a small gutter, and responds smoothly to browser resizes and Sidebar collapsing/expanding.
- Style each Viewport with a thin border and show its current dimensions centered within it.
- Treat each Viewport as a unique instance and display a stable identifier (e.g., UUID, sequential id) in its top-left corner so individual cells are easily distinguishable.

### Level-Specific Requirements

Candidates applying for mid-level or senior roles must complete the core requirements plus the items listed for their level below.

- **Mid-Level and Senior**: 
    - Persist the sidebar state (collapsed/expanded, row count, column count) between sessions.
    - On hover, display in the bottom-left corner of the hovered viewport its coordinates in both screen space (pixel offset from the browser window origin) and viewport space (pixel offset from that viewport's top-left corner, treated as the origin), hiding the info when the pointer leaves.
- **Senior Only**:
  - Support advanced viewport rearrangement: while holding `Shift`, users drag a viewport and your UX must expose three outcomes—(a) swap, exchanging the two viewports; (b) replace, moving the dragged viewport into the target cell and regenerating a fresh viewport (with a new identifier) in the origin; and (c) insert to the left, right, above, or below a target cell, which creates a new row or column populated with new empty viewports and updates the sidebar counts. How users choose among these outcomes (e.g., directional drop zones, modifier keys) is up to you, but it should be discoverable and feel cohesive.

The example colours are purely illustrative; aim for a clean, modern UX when designing the final interface.

### Example

![](example.gif)

### Constraints

- Solution should be production quality, documented, and reusable.
- Solution should contain appropriate unit testing.
- Solution should not require additional NPM packages.
- Solution should work against the latest version of Chrome, Firefox and Edge
- Replace this README with documentation specific to your implementation, covering setup, usage, and testing notes.

## Requirements

- nodejs >= 20

## Setup

- `npm install` installs project dependencies.

## Running Development Mode

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.\
The page will reload if you make edits.

## Production Build

### `npm run build`

Creates an optimized production bundle in the `build` directory.

## Testing

### `npm test`

Launches the test runner in interactive watch mode. Use this command to verify unit tests before submission.
