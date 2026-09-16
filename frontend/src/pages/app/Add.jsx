import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch, API_BASE } from '../../lib/api'

export default function Add(){
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const charCount = text.length

  async function onAnalyze(){
    if(!text.trim()){
      setError('Please paste some information first.')
      return
    }

    setError('')
    setIsLoading(true)

    try {
      const token = localStorage.getItem('token')
      if(!token){
        setError('Please log in again.')
        setIsLoading(false)
        return
      }

      const extractedData = await apiFetch(`${API_BASE}/ai/extract`, {
        method: 'POST',
        body: JSON.stringify({ rawText: text }),
      })

      if(!extractedData || typeof extractedData !== 'object') {
        setError('Unable to analyze the opportunity information.')
        setIsLoading(false)
        return
      }

      const payload = {
        ...extractedData,
        sourceText: text,
      }

      await apiFetch(`${API_BASE}/opportunities`, {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      navigate('/app/opportunities')
    } catch (err) {
      setError('Something went wrong while analyzing the opportunity.')
    } finally {
      setIsLoading(false)
    }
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
          <textarea value={text} onChange={e=>setText(e.target.value)} placeholder={example} disabled={isLoading} />

          <div className="input-foot">
            <div className="hint muted"></div><div className="char-count">{charCount}/5000</div>
          </div>

          {error && <div className="field-error">{error}</div>}

          <div className="input-actions">
            <button className="btn primary" onClick={onAnalyze} disabled={isLoading}>
              {isLoading ? 'Analyzing...' : 'Analyze Information'} <span>→</span>
            </button>
          </div>
        </div>
      </div>

      <div className="add-tip"><span>✦</span><p><b>Tip:</b> You can paste multiple messages or links at once.<br/>We’ll automatically detect and organize everything.</p><strong>➤</strong></div>
    </div>
  )
}
