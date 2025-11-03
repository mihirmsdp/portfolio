import React from "react"

const InfoItem = ({ icon, text, className }) => {
  return (
    <p className={className}>
      {icon}
      {text}
    </p>
  )
}

export default InfoItem