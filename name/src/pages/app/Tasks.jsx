import React, { useState } from 'react'
import opportunities from '../../data/opportunities'
import TaskModal from '../../components/TaskModal'

const initialTasks = [
  {id:'t1', title: 'Complete Google STEP application', related: 'Google STEP Internship', due: '2026-09-20', priority: 'High', completed:false},
  {id:'t2', title: 'Update resume for software engineering internships', related: 'JPMorgan Chase Software Engineering Program', due: '2026-09-22', priority: 'Medium', completed:false},
  {id:'t3', title: 'Register for Smart India Hackathon', related: 'Smart India Hackathon', due: '2026-11-01', priority: 'Low', completed:false},
]

export default function Tasks(){
  const [tasks, setTasks] = useState(initialTasks)
  const [modalOpen, setModalOpen] = useState(false)

  function toggleComplete(id){
    setTasks(prev=>prev.map(t=> t.id===id? {...t, completed: !t.completed}: t))
  }

  function addTask(task){
    setTasks(prev=>[task, ...prev])
  }

  const stats = {
    todo: tasks.filter(t=>!t.completed).length,
    inprogress: 0,
    completed: tasks.filter(t=>t.completed).length,
    dueSoon: tasks.filter(t=>{ const d=new Date(t.due); const days=(d - new Date())/ (1000*60*60*24); return days <=7 && days >=0 }).length
  }

  return (
    <div className="tasks-page">
      <h1>My Tasks</h1>
      <p className="muted">Stay focused and make progress on every opportunity.</p>

      <div className="task-stat-grid">
        <div className="task-stat blue"><span>□</span><div><b>{stats.todo}</b><small>To Do</small></div></div>
        <div className="task-stat purple"><span>◷</span><div><b>{stats.inprogress}</b><small>In Progress</small></div></div>
        <div className="task-stat green"><span>✓</span><div><b>{stats.completed}</b><small>Completed</small></div></div>
        <div className="task-stat orange"><span>◴</span><div><b>{stats.dueSoon}</b><small>Due Soon</small></div></div>
      </div>

      <div className="tasks-actions">
        <div><h3>Today’s Priorities</h3><p>{tasks.filter(t=>!t.completed).length} tasks to keep moving forward.</p></div>
        <button className="add-task" onClick={()=>setModalOpen(true)}>+ &nbsp; Add Task</button>
      </div>

      <div className="task-list" style={{marginTop:12}}>
        {tasks.map(t=> (
          <div key={t.id} className={`task-item ${t.completed? 'done':''}`}>
            <label className="task-left"><input type="checkbox" checked={t.completed} onChange={()=>toggleComplete(t.id)} /> <div>
              <div className="task-title">{t.title}</div>
              <div className="task-related">{t.related || 'Personal task'} <span>•</span> Due {t.due}</div>
            </div></label>
            <span className={`task-priority ${t.priority.toLowerCase()}`}>{t.priority}</span>
          </div>
        ))}
      </div>

      <TaskModal open={modalOpen} onClose={()=>setModalOpen(false)} onAdd={addTask} opportunities={opportunities} />
    </div>
  )
}
