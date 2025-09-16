import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Quotes from './pages/Quotes'
import Shipments from './pages/Shipments'
import Documents from './pages/Documents'
import Analytics from './pages/Analytics'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <div className="flex h-screen bg-bg">
        <Sidebar />
        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route path="/shipments" element={<Shipments />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App