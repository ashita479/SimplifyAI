import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Add(){
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const charCount = text.length

  function onAnalyze(){
    if(!text.trim()){
      setError('Please paste some information first.')
      return
    }
    setError('')
    // Stay frontend-only: navigate to processing
    navigate('/app/processing')
  }

  const example = `Google STEP applications are open for 2nd year students...\nDeadline is 20th September.\n\nAI Hackathon by XYZ Org. Registration link ...\nOpen for all branches. Prizes worth 50k.\n\nMicrosoft Explore Internship ...\nEligibility: 2nd/3rd year. Deadline: Oct 2.`

  return (
    <div className="add-page reference-add">
      <div className="add-left">
        <div className="page-head">
          <h2>Add Opportunity Information</h2>
          <p className="muted">Paste any information you have — from WhatsApp, Telegram, emails,<br/> college groups, websites, etc. Our AI will do the rest.</p>
        </div>

        <div className="input-card">
          <textarea value={text} onChange={e=>setText(e.target.value)} placeholder={example} />

          <div className="input-foot">
            <div className="hint muted"></div><div className="char-count">{charCount}/5000</div>
          </div>

          {error && <div className="field-error">{error}</div>}

          <div className="input-actions">
            <button className="btn primary" onClick={onAnalyze}>Analyze Information <span>→</span></button>
          </div>
        </div>
      </div>

      <div className="add-tip"><span>✦</span><p><b>Tip:</b> You can paste multiple messages or links at once.<br/>We’ll automatically detect and organize everything.</p><strong>➤</strong></div>
    </div>
  )
}
