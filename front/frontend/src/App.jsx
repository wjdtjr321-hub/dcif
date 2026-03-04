import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import MasterData from './pages/MasterData'
import About from './pages/About'
import Sidebar from './components/Sidebar'
import './App.css'

export default function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-brand">DCIF</div>
          <ul className="nav-links">
            <li><Link to="/">홈</Link></li>
          </ul>
        </nav>

        <div className="layout">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/master" element={<MasterData />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </div>

        <footer className="footer">
          <p>&copy; 2026 DCIF — React + Vite + Spring Boot MSA</p>
        </footer>
      </div>
    </Router>
  )
}
