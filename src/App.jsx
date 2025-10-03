import { useState } from 'react'
import './App.css'
import Hero from './pages/Hero'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import {HashRouter as Router, Routes, Route} from 'react-router-dom'
import { Layout } from './components/Layout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hero />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
