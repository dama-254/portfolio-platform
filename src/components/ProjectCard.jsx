import React, { useState } from "react";
function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <article className={`project-card ${hovered ? "hovered" : ""}`} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="card-image-wrap">
        <img src={project.image} alt={project.title} className="card-image" loading="lazy" />
        <div className="card-overlay"><span className="card-year">{project.year}</span></div>
      </div>
      <div className="card-body">
        <span className="card-category">{project.category}</span>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-description">{project.description}</p>
        <div className="card-tags">{project.tags.map((tag) => (<span key={tag} className="tag">{tag}</span>))}</div>
      </div>
    </article>
  );
}
export default ProjectCard;
