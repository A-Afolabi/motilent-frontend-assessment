import React from "react";
import { render, screen } from "@testing-library/react";

import { App } from "../App";

test("Renders the grid controls and viewports", () => {
  render(<App />);
  expect(screen.getByLabelText(/rows/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/columns/i)).toBeInTheDocument();

  expect(screen.getAllByTestId('viewport')).toHaveLength(9)
});
