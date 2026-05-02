import React from "react";
import ProjectCard from "./ProjectCard";
function ProjectList({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◈</div>
        <h3 className="empty-title">No projects found</h3>
        <p className="empty-text">Try adjusting your search or filter.</p>
      </div>
    );
  }
  return (
    <div className="project-grid" id="projects">
      {projects.map((project) => (<ProjectCard key={project.id} project={project} />))}
    </div>
  );
}
export default ProjectList;
