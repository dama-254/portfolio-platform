import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import ProjectList from "../components/ProjectList";

const mockProjects = [
  { id: 1, title: "Project One", category: "Branding", description: "First.", tags: ["Logo"], year: "2024", image: "https://via.placeholder.com/600" },
  { id: 2, title: "Project Two", category: "Web Design", description: "Second.", tags: ["UI"], year: "2023", image: "https://via.placeholder.com/600" },
];

describe("ProjectList", () => {
  test("renders a project card for each project", () => {
    const { container } = render(<ProjectList projects={mockProjects} />);
    const cards = container.querySelectorAll(".project-card");
    expect(cards).toHaveLength(2);
  });

  test("renders all project titles", () => {
    render(<ProjectList projects={mockProjects} />);
    expect(screen.getByText("Project One")).toBeInTheDocument();
    expect(screen.getByText("Project Two")).toBeInTheDocument();
  });

  test("shows empty state when no projects", () => {
    render(<ProjectList projects={[]} />);
    expect(screen.getByText(/No projects found/i)).toBeInTheDocument();
  });
});
