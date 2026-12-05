import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function Heading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[.25em] text-cyan-400">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-slate-400">{children}</p>}
    </div>
  )
}

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-md border border-sky-400/20 bg-sky-400/10 px-2 py-0.5 font-mono text-xs text-sky-200">{children}</span>
)

const cls: Record<string, string> = {
  official: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  secondary: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  hypothesis: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  unavailable: 'border-slate-400/30 bg-slate-400/10 text-slate-300',
}
export const ClassBadge = ({ kind, children }: { kind: string; children: ReactNode }) => (
  <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls[kind] ?? cls.unavailable}`}>{children}</span>
)
