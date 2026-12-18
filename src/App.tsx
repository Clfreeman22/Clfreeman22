import Navbar from './components/Navbar.tsx'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.tsx'
import About from './pages/About.tsx'
import Experience from './pages/Experience.tsx'
import Projects from './pages/Projects.tsx'
import Contact from './pages/Contact.tsx'
import Resume from './pages/Resume.tsx'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </main>
    </div>
  )
}

export default App