import React from "react"
import { CheckIcon } from "./icons"

const ExperienceCard = ({ title, company, companyLogo, duration, responsibilities }) => {
  return (
    <div className="experience-item">
      <div className="exp-header">
        <div>
          <h3>{title}</h3>
          <p className="company">
            {companyLogo && (
              <img
                src={companyLogo}
                alt={`${company} Logo`}
                width="32"
                height="32"
                style={{ marginRight: "0.5rem" }}
              />
            )}
            {company}
          </p>
        </div>
        <span className="duration">{duration}</span>
      </div>
      <ul>
        {responsibilities.map((responsibility, index) => (
          <li key={index}>
            <CheckIcon />
            {responsibility}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ExperienceCard