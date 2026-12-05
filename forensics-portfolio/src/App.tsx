import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Background from './components/Background'
import Dock from './components/Dock'
import Home from './pages/Home'
import ActivityPage from './pages/ActivityPage'
import { scrollToId } from './lib/scroll'

export default function App() {
  const [showTop, setShowTop] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const f = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <Background />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activity/:slug" element={<ActivityPage />} />
        <Route path="*" element={<ActivityPage />} />
      </Routes>
      <Dock />
      {showTop && (
        <button
          aria-label="Back to top"
          onClick={() => (pathname === '/' ? scrollToId('home') : window.scrollTo({ top: 0, behavior: 'smooth' }))}
          className="glass fixed bottom-24 right-4 z-40 rounded-full p-3 text-cyan-300 transition hover:text-white"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  )
}
