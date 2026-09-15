import React from 'react'

export default function Chip({ label, selected, onToggle }){
  return (
    <button type="button" className={`chip ${selected? 'selected':''}`} onClick={onToggle}>
      {label}
    </button>
  )
}
