import React from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'

export default function App(){
  return (
    <div style={{minHeight:'100vh'}}>
      <div className="container">
        <Sidebar />
        <main className="main">
          <Dashboard />
        </main>
      </div>
    </div>
  )
}
