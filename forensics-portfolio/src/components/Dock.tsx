import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Briefcase, FolderGit2, Home, Mail, User } from 'lucide-react'
import { scrollToId } from '../lib/scroll'

const items = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'activities', label: 'Activities', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export default function Dock() {
  const nav = useNavigate()
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [seen, setSeen] = useState('home')

  useEffect(() => {
    if (!onHome) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSeen(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [onHome])

  const active = onHome ? seen : 'activities'
  const go = (id: string) => (onHome ? scrollToId(id) : nav('/', { state: { scroll: id } }))

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <ul className="glass flex gap-1 rounded-2xl p-1.5 shadow-2xl shadow-black/50">
        {items.map(({ id, label, icon: Icon }) => {
          const on = active === id
          return (
            <li key={id}>
              <button
                onClick={() => go(id)}
                aria-current={on ? 'page' : undefined}
                className={`flex min-w-[58px] flex-col items-center gap-0.5 rounded-xl px-2.5 py-2 text-[11px] font-medium transition sm:min-w-[84px] sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${
                  on ? 'bg-gradient-to-br from-cyan-400/25 to-blue-500/25 text-cyan-200 ring-1 ring-cyan-400/40' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={18} aria-hidden />
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
