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

  const categories = useMemo(() => {
    const cats = projects.map(function(p) { return p.category; });
    const unique = cats.filter(function(cat, index) { return cats.indexOf(cat) === index; });
    return ["All"].concat(unique);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter(function(project) {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        project.title.toLowerCase().indexOf(term) !== -1 ||
        project.description.toLowerCase().indexOf(term) !== -1 ||
        project.category.toLowerCase().indexOf(term) !== -1 ||
        project.tags.some(function(tag) { return tag.toLowerCase().indexOf(term) !== -1; });
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [projects, searchTerm, activeCategory]);

  function handleAddProject(newProject) { setProjects(function(prev) { return [newProject].concat(prev); }); }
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
          <SearchBar
            searchTerm={searchTerm}
            onSearch={handleSearch}
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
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
