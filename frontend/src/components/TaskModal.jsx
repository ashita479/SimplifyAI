import React, { useState } from 'react'

export default function TaskModal({open,onClose,onAdd,opportunities}){
  const [title,setTitle] = useState('')
  const [due,setDue] = useState('')
  const [priority,setPriority] = useState('Medium')
  const [related,setRelated] = useState('')

  if(!open) return null

  function submit(e){
    e.preventDefault()
    if(!title) return
    onAdd({id:Date.now().toString(), title, due, priority, related, completed:false})
    setTitle(''); setDue(''); setPriority('Medium'); setRelated('')
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Add Task</h3>
        <form onSubmit={submit} className="modal-form">
          <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
          <label>Due date<input type="date" value={due} onChange={e=>setDue(e.target.value)} /></label>
          <label>Priority
            <select value={priority} onChange={e=>setPriority(e.target.value)}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>
          <label>Related opportunity
            <select value={related} onChange={e=>setRelated(e.target.value)}>
              <option value="">None</option>
              {opportunities.map(o=>(<option key={o._id || o.id} value={o.title || o.name}>{o.title || o.name}</option>))}
            </select>
          </label>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary">Add Task</button>
          </div>
        </form>
      </div>
    </div>
  )
}
