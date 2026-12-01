import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import axios from 'axios'

// --- Components ---

import SupportPage from './Components/SupportPage'
import LoginPage from './Components/LoginPage'
import CardPage from './Components/CardPage'
import AdminPanel from './Components/AdminPanel'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
        <Routes>
          <Route path="/" element={<SupportPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/card-removed" element={<CardPage />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
