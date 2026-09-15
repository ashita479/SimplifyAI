import React from 'react'
import BrandLogo from './BrandLogo'

export default function AuthVisual(){
  return (
    <div className="auth-visual" aria-hidden>
      <div className="auth-visual-inner">
        <div className="auth-brand">
          <BrandLogo className="brand-mark" />
          <div className="brand-text">Opportunities</div>
        </div>

        <div className="visual-figure" role="img" aria-label="Student with laptop illustration">
          <svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="g1" x1="0" x2="1">
                <stop offset="0%" stopColor="#EDE9FE" />
                <stop offset="100%" stopColor="#D7F3FF" />
              </linearGradient>
              <linearGradient id="g2" x1="0" x2="1">
                <stop offset="0%" stopColor="#C7D2FE" />
                <stop offset="100%" stopColor="#B4E7FF" />
              </linearGradient>
            </defs>

            <g fill="none" fillRule="evenodd">
              <ellipse cx="90" cy="60" rx="120" ry="60" fill="url(#g1)" opacity="0.85" />
              <ellipse cx="240" cy="110" rx="130" ry="70" fill="url(#g2)" opacity="0.8" />

              <g transform="translate(110,70)">
                <rect x="10" y="70" width="180" height="90" rx="22" fill="#fff" stroke="rgba(120,130,200,0.12)" />
                <rect x="36" y="92" width="128" height="52" rx="8" fill="#f6f8ff" />
                <rect x="58" y="106" width="84" height="8" rx="4" fill="#e6ecff" />
                <circle cx="70" cy="38" r="30" fill="#fff" stroke="rgba(120,130,200,0.06)" />
                <path d="M50 36c6-10 22-13 34-6" stroke="#2f3658" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9" />
              </g>

              <g transform="translate(86,120)">
                <rect x="0" y="0" width="200" height="120" rx="14" fill="#f8f9ff" stroke="rgba(120,130,200,0.08)" />
                <rect x="12" y="12" width="176" height="84" rx="8" fill="#ffffff" />
                <rect x="22" y="26" width="156" height="12" rx="6" fill="#eef2ff" />
                <rect x="22" y="46" width="120" height="8" rx="4" fill="#e6ecff" />
                <rect x="22" y="62" width="84" height="8" rx="4" fill="#e6ecff" />
              </g>

              <g fill="#fff" opacity="0.9" transform="translate(300,20)">
                <circle cx="6" cy="6" r="6" fill="#fff" opacity="0.18" />
                <rect x="-8" y="18" width="24" height="14" rx="3" fill="#fff" opacity="0.06" />
              </g>
            </g>
          </svg>
        </div>

        <div className="visual-note">Organize, discover, and act on opportunities.</div>
      </div>
    </div>
  )
}
