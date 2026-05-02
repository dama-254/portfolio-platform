import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import App from "../components/App";

describe("App", () => {
  test("renders the header", () => {
    const { container } = render(<App />);
    expect(container.querySelector("header")).toBeInTheDocument();
  });

  test("renders the project list", () => {
    const { container } = render(<App />);
    expect(container.querySelector(".project-grid")).toBeInTheDocument();
  });

  test("renders the add project form", () => {
    render(<App />);
    expect(screen.getByText(/Add New Project/i)).toBeInTheDocument();
  });

  test("renders the search input", () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/Search projects/i)).toBeInTheDocument();
  });

  test("renders project cards for initial data", () => {
    const { container } = render(<App />);
    const cards = container.querySelectorAll(".project-card");
    expect(cards.length).toBeGreaterThan(0);
  });
});
