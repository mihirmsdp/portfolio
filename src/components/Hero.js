import React from "react"
import InfoItem from "./InfoItem"
import SocialLinks from "./SocialLinks"
import { LayersIcon, BriefcaseIcon, DownloadIcon, MailIcon } from "./icons"

const Hero = ({ name, title, specialty, currentRole, resumeUrl, email, socialLinks }) => {
  return (
    <div className="left-column">
      <h1 className="name">{name}</h1>
      <p className="title">{title}</p>
      
      <div className="info-items">
        <InfoItem 
          icon={<LayersIcon />} 
          text={specialty} 
          className="specialty"
        />
        <InfoItem 
          icon={<BriefcaseIcon />} 
          text={currentRole} 
          className="current"
        />
      </div>

      <div className="button-group">
        
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary"
        >
          <DownloadIcon />
          Download Resume
        </a>
        
        <a
          href={`mailto:${email}`}
          className="button button-secondary"
        >
          <MailIcon />
          Contact Me
        </a>
      </div>

      <SocialLinks links={socialLinks} />
    </div>
  )
}

export default Hero