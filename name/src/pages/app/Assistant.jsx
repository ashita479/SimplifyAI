import React, { useState } from 'react'
import opportunities from '../../data/opportunities'

const SUGGESTED = [
  'What should I work on today?',
  'Which opportunities should I apply to first?',
  'What deadlines are coming up?',
  'Show me my best matches.'
]

export default function Assistant(){
  const [messages, setMessages] = useState([
    {from: 'ai', text: 'Hi Ashita 👋 I’ve looked at your opportunities and deadlines. What would you like to work on?'}
  ])
  const [input, setInput] = useState('')

  function pushUser(text){
    setMessages(prev=>[...prev, {from:'user', text}])
    setTimeout(()=>{
      setMessages(prev=>[...prev, {from:'ai', text: mockResponse(text)}])
    }, 600)
  }

  function onSend(){ if(!input.trim()) return; pushUser(input); setInput('') }

  function mockResponse(text){
    if(text.includes('today')){
      return 'You have 3 high-priority opportunities coming up. I’d recommend: 1. Complete the Google STEP application — deadline Sep 20. 2. Prepare your resume for JPMorgan — deadline Oct 05. 3. Review Smart India Hackathon requirements — deadline Nov 10.'
    }
    if(text.includes('apply')){
      return 'Focus on high-match internships first: Google STEP, AWS Student Hackathon, and then JPMorgan. Prepare role-specific resume and highlight relevant skills.'
    }
    if(text.includes('deadlines')){
      const soon = opportunities.slice().sort((a,b)=>new Date(a.deadline)-new Date(b.deadline)).slice(0,4)
      return 'Upcoming: ' + soon.map(s=>`${s.title} (${s.deadline})`).join('; ')
    }
    if(text.includes('best')){
      return 'Top matches for you are: ' + opportunities.filter(o=>o.matchPercentage>=80).map(o=>o.title).join(', ')
    }
    return 'I recommend starting with your highest match opportunities and creating tasks for application steps. Want me to create tasks for you?' 
  }

  return (
    <div className="assistant-page ai-page">
      <div className="assistant-main">
        <div className="ai-heading"><div className="ai-orb">✦</div><div><h1>Your AI Assistant</h1><p className="muted">Your personal guide for making the most of every opportunity.</p></div></div>

        <div className="assistant-card">
          <div className="chat-title"><div className="chat-bot">● ●</div><div><b>Opportunity Assistant</b><span><i/> Online and ready to help</span></div></div>
          <div className="messages">
            {messages.map((m,i)=> (
              <div key={i} className={`message ${m.from}`}>
                <div className="msg-text">{m.text}</div>
              </div>
            ))}
          </div>

          <div className="suggested">
            {SUGGESTED.map(s=>(<button key={s} className="chip" onClick={()=>pushUser(s)}>{s} <span>→</span></button>))}
          </div>

          <div className="chat-input">
            <input placeholder="Ask anything about your opportunities..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') onSend() }} />
            <button className="btn primary" onClick={onSend}>↑</button>
          </div>
        </div>
      </div>

      <aside className="assistant-side">
        <div className="ai-card">
          <div className="ai-side-icon">✦</div>
          <div className="muted small">AI Assistant</div>
          <h4>How I can help</h4>
          <ul>
            <li><span>⌕</span> Find opportunities</li>
            <li><span>↑</span> Prioritize applications</li>
            <li><span>□</span> Track deadlines</li>
            <li><span>✓</span> Create tasks</li>
            <li><span>✦</span> Understand your matches</li>
          </ul>
        </div>
      </aside>
    </div>
  )
}
