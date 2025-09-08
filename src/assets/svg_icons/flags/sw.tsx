import React from "react"

const SwahiliFlag: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="24"
    height="16"
    viewBox="0 0 3 2"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="3" height="2" fill="#000000" />
    <rect width="3" height="0.4" y="0.4" fill="#FF0000" />
    <rect width="3" height="0.4" y="1.2" fill="#FF0000" />
    <rect width="3" height="0.2" y="0.6" fill="#FFFFFF" />
    <rect width="3" height="0.2" y="1.2" fill="#FFFFFF" />
    <rect width="3" height="0.4" y="0.8" fill="#006600" />
    <rect width="3" height="0.2" y="1.4" fill="#FFFFFF" />
    <rect width="3" height="0.2" y="0.2" fill="#FFFFFF" />
    <rect width="3" height="0.4" y="0" fill="#00CCFF" />
    <rect width="3" height="0.4" y="1.6" fill="#00CCFF" />
  </svg>
)

export default SwahiliFlag
