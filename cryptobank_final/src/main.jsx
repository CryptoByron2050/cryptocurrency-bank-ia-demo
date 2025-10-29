import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import { makeServer } from './mirage/server'

// start mock server
if (import.meta.env.MODE === 'development' || true) {
  makeServer({ environment: 'development' })
}

createRoot(document.getElementById('root')).render(<App />)
