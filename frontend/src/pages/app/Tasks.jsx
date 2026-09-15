import React, { useEffect, useMemo, useState } from 'react'
import TaskModal from '../../components/TaskModal'

const API_BASE = 'http://localhost:5000/api'

function inferPriority(task) {
  const dueDate = task?.dueDate || task?.due || ''
  if (!dueDate) return 'Medium'

  const diffDays = (new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24)
  if (diffDays <= 3) return 'High'
  if (diffDays <= 7) return 'Medium'
  return 'Low'
}

function normalizeTask(task) {
  const raw = task || {}
  const id = raw._id || raw.id
  const dueDate = raw.dueDate || raw.due || ''
  const priority = raw.priority || inferPriority(raw)

  return {
    ...raw,
    id,
    title: raw.title || 'Untitled task',
    completed: !!raw.completed,
    due: dueDate ? new Date(dueDate).toISOString().split('T')[0] : '',
    related: raw.description || raw.related || 'Personal task',
    priority,
  }
}

export default function Tasks(){
  const [tasks, setTasks] = useState([])
  const [opportunities, setOpportunities] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchWithAuth(url, options={}) {
    const token = localStorage.getItem('token')
    const headers = { ...(options.headers || {}) }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const res = await fetch(url, { ...options, headers })
    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      throw new Error(data?.message || 'Request failed')
    }

    return data
  }

  async function loadTasksAndOpportunities() {
    const token = localStorage.getItem('token')
    if (!token) {
      setError('Please log in to view your tasks.')
      setLoading(false)
      return
    }

    try {
      const [taskData, opportunityData] = await Promise.all([
        fetchWithAuth(`${API_BASE}/tasks`),
        fetchWithAuth(`${API_BASE}/opportunities`),
      ])

      const normalizedTasks = Array.isArray(taskData) ? taskData.map(normalizeTask) : []
      const normalizedOpportunities = Array.isArray(opportunityData) ? opportunityData : []

      setTasks(normalizedTasks)
      setOpportunities(normalizedOpportunities)
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to load tasks.')
      setTasks([])
      setOpportunities([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasksAndOpportunities()
  }, [])

  async function toggleComplete(task) {
    const token = localStorage.getItem('token')
    if (!token) {
      setError('Please log in to update your tasks.')
      return
    }

    try {
      const updated = await fetchWithAuth(`${API_BASE}/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      })

      setTasks(prev => prev.map(t => (t.id === task.id ? normalizeTask(updated || { ...t, completed: !task.completed }) : t)))
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to update task.')
    }
  }

  async function addTask(task) {
    try {
      const created = await fetchWithAuth(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: task.title,
          description: task.related || '',
          dueDate: task.due || null,
          completed: false,
          priority: task.priority,
        }),
      })

      setTasks(prev => [normalizeTask(created), ...prev])
      setError('')
      setModalOpen(false)
    } catch (err) {
      setError(err.message || 'Unable to create task.')
    }
  }

  async function deleteTask(taskId) {
    try {
      await fetchWithAuth(`${API_BASE}/tasks/${taskId}`, { method: 'DELETE' })
      setTasks(prev => prev.filter(task => (task.id || task._id) !== taskId))
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to delete task.')
    }
  }

  const stats = useMemo(() => ({
    todo: tasks.filter(t => !t.completed).length,
    inprogress: 0,
    completed: tasks.filter(t => t.completed).length,
    dueSoon: tasks.filter(t => {
      if (!t.due) return false
      const d = new Date(t.due)
      const days = (d - new Date()) / (1000 * 60 * 60 * 24)
      return days <= 7 && days >= 0
    }).length,
  }), [tasks])

  return (
    <div className="tasks-page">
      <h1>My Tasks</h1>
      <p className="muted">Stay focused and make progress on every opportunity.</p>

      {error && !loading && <div className="field-error" style={{ marginTop: '10px' }}>{error}</div>}

      <div className="task-stat-grid">
        <div className="task-stat blue"><span>□</span><div><b>{stats.todo}</b><small>To Do</small></div></div>
        <div className="task-stat purple"><span>◷</span><div><b>{stats.inprogress}</b><small>In Progress</small></div></div>
        <div className="task-stat green"><span>✓</span><div><b>{stats.completed}</b><small>Completed</small></div></div>
        <div className="task-stat orange"><span>◴</span><div><b>{stats.dueSoon}</b><small>Due Soon</small></div></div>
      </div>

      <div className="tasks-actions">
        <div><h3>Today’s Priorities</h3><p>{tasks.filter(t => !t.completed).length} tasks to keep moving forward.</p></div>
        <button className="add-task" onClick={() => setModalOpen(true)}>+ &nbsp; Add Task</button>
      </div>

      {loading ? (
        <div className="field-error" style={{ marginTop: '10px' }}>Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="field-error" style={{ marginTop: '10px' }}>No tasks yet.</div>
      ) : (
        <div className="task-list" style={{ marginTop: 12 }}>
          {tasks.map(t => (
            <div key={t.id} className={`task-item ${t.completed ? 'done' : ''}`}>
              <label className="task-left">
                <input type="checkbox" checked={t.completed} onChange={() => toggleComplete(t)} />
                <div>
                  <div className="task-title">{t.title}</div>
                  <div className="task-related">{t.related || 'Personal task'}{t.due ? <><span>•</span> Due {t.due}</> : ''}</div>
                </div>
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className={`task-priority ${String(t.priority || 'medium').toLowerCase()}`}>{t.priority || 'Medium'}</span>
                <button type="button" onClick={() => deleteTask(t.id)} style={{ border: 'none', background: 'transparent', color: '#b91c1c', cursor: 'pointer', fontSize: '13px', fontWeight: 700 }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <TaskModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={addTask} opportunities={opportunities} />
    </div>
  )
}
