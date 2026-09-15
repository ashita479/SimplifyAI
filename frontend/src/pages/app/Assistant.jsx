import React, { useState } from 'react'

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
  const [loading, setLoading] = useState(false)

  async function sendMessage(messageText){
    const text = messageText.trim()
    if (!text || loading) return

    setMessages(prev => [...prev, { from: 'user', text }])
    setInput('')
    setLoading(true)

    setMessages(prev => [...prev, { from: 'ai', text: 'Typing...', isTyping: true }])

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        throw new Error('Please log in to use the assistant.')
      }

      const res = await fetch('http://localhost:5000/api/agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ message: text }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(data?.message || 'The assistant could not respond right now.')
      }

      setMessages(prev => {
        const next = [...prev]
        const last = next.length - 1
        if (next[last] && next[last].isTyping) {
          next[last] = { from: 'ai', text: data.response || 'I could not generate a response.' }
        } else {
          next.push({ from: 'ai', text: data.response || 'I could not generate a response.' })
        }
        return next
      })
    } catch (error) {
      setMessages(prev => {
        const next = [...prev]
        const last = next.length - 1
        if (next[last] && next[last].isTyping) {
          next[last] = { from: 'ai', text: error.message || 'Something went wrong with the assistant.' }
        } else {
          next.push({ from: 'ai', text: error.message || 'Something went wrong with the assistant.' })
        }
        return next
      })
    } finally {
      setLoading(false)
    }
  }

  function onSend(){ sendMessage(input) }

  return (
    <div className="assistant-page ai-page">
      <div className="assistant-main">
        <div className="ai-heading"><div className="ai-orb">✦</div><div><h1>Your AI Assistant</h1><p className="muted">Your personal guide for making the most of every opportunity.</p></div></div>

        <div className="assistant-card">
          <div className="chat-title"><div className="chat-bot">● ●</div><div><b>Opportunity Assistant</b><span><i/> Online and ready to help</span></div></div>
          <div className="messages">
            {messages.map((m, i) => (
              <div key={i} className={`message ${m.from} ${m.isTyping ? 'typing' : ''}`}>
                <div className="msg-text">{m.text}</div>
              </div>
            ))}
          </div>

          <div className="suggested">
            {SUGGESTED.map(s => (
              <button key={s} className="chip" onClick={() => sendMessage(s)} disabled={loading}>{s} <span>→</span></button>
            ))}
          </div>

          <div className="chat-input">
            <input
              placeholder="Ask anything about your opportunities..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') onSend() }}
              disabled={loading}
            />
            <button className="btn primary" onClick={onSend} disabled={loading}>↑</button>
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
