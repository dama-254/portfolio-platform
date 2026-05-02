import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import ProjectCard from "../components/ProjectCard";

const mockProject = {
  id: 1,
  title: "Test Project",
  category: "Branding",
  description: "A test project description.",
  tags: ["Logo", "Print"],
  year: "2024",
  image: "https://via.placeholder.com/600",
};

describe("ProjectCard", () => {
  test("renders project title", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Test Project")).toBeInTheDocument();
  });

  test("renders project category", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Branding")).toBeInTheDocument();
  });

  test("renders project description", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("A test project description.")).toBeInTheDocument();
  });

  test("renders project tags", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Logo")).toBeInTheDocument();
    expect(screen.getByText("Print")).toBeInTheDocument();
  });

  test("renders project year", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("2024")).toBeInTheDocument();
  });
});
