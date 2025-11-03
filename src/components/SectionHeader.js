import React from "react"

const SectionHeader = ({ icon, title }) => {
  return (
    <div className="section-header">
      {icon}
      <h2>{title}</h2>
    </div>
  )
}

export default SectionHeader