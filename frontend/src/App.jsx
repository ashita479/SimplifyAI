import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Signup from './pages/Signup'
import Login from './pages/Login'
import ProfileSetup from './pages/ProfileSetup'
import AppLayout from './components/AppLayout'
import Dashboard from './pages/app/Dashboard'
import Add from './pages/app/Add'
import Opportunities from './pages/app/Opportunities'
import Tasks from './pages/app/Tasks'
import Applications from './pages/app/Applications'
import Assistant from './pages/app/Assistant'
import Profile from './pages/app/Profile'
import OpportunityDetails from './pages/app/OpportunityDetails'
import Processing from './pages/app/Processing'
import { Navigate } from 'react-router-dom'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile-setup" element={<ProfileSetup />} />

      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="add" element={<Add />} />
        <Route path="processing" element={<Processing />} />
        <Route path="opportunities" element={<Opportunities />} />
        <Route path="opportunities/:id" element={<OpportunityDetails />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="applications" element={<Applications />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}
