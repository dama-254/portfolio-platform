import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "../components/SearchBar";

const categories = ["All", "Branding", "Web Design"];

describe("SearchBar", () => {
  test("renders the search input", () => {
    render(<SearchBar searchTerm="" onSearch={() => {}} categories={categories} activeCategory="All" onCategoryChange={() => {}} />);
    expect(screen.getByPlaceholderText(/Search projects/i)).toBeInTheDocument();
  });

  test("calls onSearch when user types", () => {
    const onSearch = vi.fn();
    render(<SearchBar searchTerm="" onSearch={onSearch} categories={categories} activeCategory="All" onCategoryChange={() => {}} />);
    fireEvent.change(screen.getByPlaceholderText(/Search projects/i), { target: { value: "branding" } });
    expect(onSearch).toHaveBeenCalledWith("branding");
  });

  test("renders category filter buttons", () => {
    render(<SearchBar searchTerm="" onSearch={() => {}} categories={categories} activeCategory="All" onCategoryChange={() => {}} />);
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Branding")).toBeInTheDocument();
  });

  test("calls onCategoryChange when a filter is clicked", () => {
    const onCategoryChange = vi.fn();
    render(<SearchBar searchTerm="" onSearch={() => {}} categories={categories} activeCategory="All" onCategoryChange={onCategoryChange} />);
    fireEvent.click(screen.getByText("Branding"));
    expect(onCategoryChange).toHaveBeenCalledWith("Branding");
  });
});
