import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PollProvider } from './context/PollContext'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Create from './pages/Create'
import MyPolls from './pages/MyPolls'
import Vote from './pages/Vote'
import Results from './pages/Results'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Community from './pages/Community'
import Notification from './components/Notification'
import Loading from './components/Loading'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Simuler un temps de chargement
    const timer = setTimeout(() => setLoading(false), 1000)
    
    // Détecter la taille de l'écran
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <AuthProvider>
      <NotificationProvider>
        <PollProvider>
          <Router>
            <div className="app">
              <Header isMobile={isMobile} />
              <Notification />
              <div className="app-container">
                <Navigation isMobile={isMobile} />
                <main>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<Create />} />
                    <Route path="/my-polls" element={<MyPolls />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/vote/:pollId" element={<Vote />} />
                    <Route path="/results/:pollId" element={<Results />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/register" element={<Register />} />
                  </Routes>
                </main>
              </div>
              
              {/* Footer pour mobile */}
              {isMobile && (
                <div className="mobile-footer">
                  <p>© 2024 VoteNum - Bargui Hadil & Lissir Roudaina</p>
                </div>
              )}
            </div>
          </Router>
        </PollProvider>
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App