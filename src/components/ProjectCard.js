import React from "react"
import { ExternalLinkIcon } from "./icons"

const ProjectCard = ({ icon, title, description, tags, link }) => {
  return (
    <div className="project-card">
      <div className="project-icon">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags">
        {tags.map((tag, index) => (
          <span key={index}>{tag}</span>
        ))}
      </div>
      <a href={link} className="project-link" target="_blank" rel="noopener noreferrer">
        View Project
        <ExternalLinkIcon />
      </a>
    </div>
  )
}

export default ProjectCard