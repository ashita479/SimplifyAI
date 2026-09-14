import React from 'react'

export default function BrandLogo({className = ''}){
  return (
    <span className={`opportunities-logo ${className}`} aria-hidden="true">
      <svg viewBox="0 0 36 36" focusable="false">
        <defs>
          <linearGradient id="opportunities-logo-gradient" x1="5" y1="4" x2="31" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#706BFF" />
            <stop offset="1" stopColor="#4544E8" />
          </linearGradient>
        </defs>
        <path d="M18 4.5l3.3 9.2L30.5 18l-9.2 4.3L18 31.5l-3.3-9.2L5.5 18l9.2-4.3L18 4.5Z" fill="url(#opportunities-logo-gradient)"/>
      </svg>
    </span>
  )
}
