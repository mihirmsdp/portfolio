import React from "react"
import { GithubIcon, LinkedInIcon } from "./icons"

const SocialLinks = ({ links }) => {
  const iconMap = {
    github: <GithubIcon />,
    linkedin: <LinkedInIcon />
  }

  return (
    <div className="social-links">
      {links.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          title={link.title}
        >
          {iconMap[link.type]}
        </a>
      ))}
    </div>
  )
}

export default SocialLinks