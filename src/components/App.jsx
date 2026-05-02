import React, { useState, useMemo } from "react";
import Header from "./Header";
import Hero from "./Hero";
import SearchBar from "./SearchBar";
import ProjectList from "./ProjectList";
import AddProjectForm from "./AddProjectForm";
import initialProjects from "../data/projects";
function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], [projects]);
  const filteredProjects = useMemo(() => projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || project.description.toLowerCase().includes(searchTerm.toLowerCase()) || project.category.toLowerCase().includes(searchTerm.toLowerCase()) || project.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    return matchesSearch && matchesCategory;
  }), [projects, searchTerm, activeCategory]);
  function handleAddProject(newProject) { setProjects((prev) => [newProject, ...prev]); }
  function handleSearch(term) { setSearchTerm(term); }
  function handleCategoryChange(category) { setActiveCategory(category); }
  return (
    <div className="app">
      <Header />
      <Hero projectCount={projects.length} />
      <main className="main-content">
        <section className="projects-section">
          <div className="section-header">
            <h2 className="section-title">Our Work</h2>
            <span className="result-count">{filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}</span>
          </div>
          <SearchBar searchTerm={searchTerm} onSearch={handleSearch} categories={categories} activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
          <ProjectList projects={filteredProjects} />
        </section>
        <AddProjectForm onAddProject={handleAddProject} />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-logo">◆ FOLIO</span>
          <p className="footer-text">© {new Date().getFullYear()} Creative Agency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
export default App;
