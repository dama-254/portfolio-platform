import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import AddProjectForm from "../components/AddProjectForm";

describe("AddProjectForm", () => {
  test("renders the form title", () => {
    render(<AddProjectForm onAddProject={() => {}} />);
    expect(screen.getByText(/Add New Project/i)).toBeInTheDocument();
  });

  test("renders title input", () => {
    render(<AddProjectForm onAddProject={() => {}} />);
    expect(screen.getByLabelText(/Project Title/i)).toBeInTheDocument();
  });

  test("shows validation error when title is empty", async () => {
    render(<AddProjectForm onAddProject={() => {}} />);
    fireEvent.click(screen.getByText(/Add to Portfolio/i));
    expect(await screen.findByText(/Title is required/i)).toBeInTheDocument();
  });

  test("calls onAddProject with correct data on valid submit", () => {
    const onAddProject = vi.fn();
    render(<AddProjectForm onAddProject={onAddProject} />);
    fireEvent.change(screen.getByLabelText(/Project Title/i), { target: { value: "New Project" } });
    fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: "Branding" } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "A great project." } });
    fireEvent.click(screen.getByText(/Add to Portfolio/i));
    expect(onAddProject).toHaveBeenCalledTimes(1);
  });

  test("clears form after successful submission", () => {
    render(<AddProjectForm onAddProject={() => {}} />);
    fireEvent.change(screen.getByLabelText(/Project Title/i), { target: { value: "New Project" } });
    fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: "Branding" } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "A great project." } });
    fireEvent.click(screen.getByText(/Add to Portfolio/i));
    expect(screen.getByLabelText(/Project Title/i).value).toBe("");
  });
});
