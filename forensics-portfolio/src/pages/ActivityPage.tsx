import { useEffect, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, ChevronDown, FileText, Info, ShieldCheck, Square } from 'lucide-react'
import { activities } from '../data/activities'
import type { Block, Section } from '../data/types'
import { ClassBadge, Tag } from '../components/ui'

const tones = {
  info: { c: 'border-sky-400/30 bg-sky-400/10 text-sky-200', i: Info },
  warn: { c: 'border-amber-400/30 bg-amber-400/10 text-amber-200', i: AlertTriangle },
  ok: { c: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200', i: ShieldCheck },
}

function Cell({ v }: { v: string }): ReactNode {
  const m = v.match(/^\{(\w+)\}(.*)$/)
  return m ? <ClassBadge kind={m[1]}>{m[2]}</ClassBadge> : v
}

function Render({ b }: { b: Block }) {
  switch (b.t) {
    case 'p':
      return <p className="leading-relaxed text-slate-300">{b.text}</p>
    case 'list':
      return <ul className="space-y-2">{b.items.map((i) => <li key={i} className="flex gap-3 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />{i}</li>)}</ul>
    case 'checklist':
      return <ul className="space-y-2">{b.items.map((i) => <li key={i} className="flex gap-3 text-slate-300"><Square size={16} className="mt-1 shrink-0 text-amber-300" aria-label="Pending" />{i}</li>)}</ul>
    case 'table':
      return (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-white/5 font-mono text-xs uppercase tracking-wider text-slate-400">
              <tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={`px-4 py-3 align-top ${j === 0 ? 'font-medium text-white' : 'text-slate-300'}`}><Cell v={c} /></td>)}</tr>)}
            </tbody>
          </table>
        </div>
      )
    case 'steps':
      return (
        <ol className="grid gap-3 sm:grid-cols-2">
          {b.items.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-white/10 bg-white/[.03] p-4">
              <p className="font-mono text-xs text-cyan-400">STEP {i + 1}</p>
              <p className="font-medium text-white">{s.title}</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-400">{s.points.map((p) => <li key={p}>• {p}</li>)}</ul>
            </li>
          ))}
        </ol>
      )
    case 'flow':
      return (
        <ol className="flex flex-wrap items-center gap-2">
          {b.items.map((f, i) => (
            <li key={f} className="flex items-center gap-2">
              <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-sm text-cyan-100">{f}</span>
              {i < b.items.length - 1 && <ArrowRight size={14} className="text-slate-600" aria-hidden />}
            </li>
          ))}
        </ol>
      )
    case 'timeline':
      return (
        <ol className="space-y-4 border-l border-cyan-400/20 pl-5">
          {b.items.map((t, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full bg-cyan-400 ring-4 ring-ink-900" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-cyan-300">{t.when}</span>
                <ClassBadge kind={t.cls}>{t.cls[0].toUpperCase() + t.cls.slice(1)}</ClassBadge>
              </div>
              <p className="mt-1 text-slate-300">{t.text}</p>
            </li>
          ))}
        </ol>
      )
    case 'code':
      return (
        <figure>
          <figcaption className="mb-1 font-mono text-xs text-slate-500">{b.label}</figcaption>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-ink-950 p-4 font-mono text-xs leading-relaxed text-cyan-100"><code>{b.text}</code></pre>
        </figure>
      )
    case 'callout': {
      const t = tones[b.tone]
      return (
        <div role="note" className={`flex gap-3 rounded-xl border p-4 ${t.c}`}>
          <t.i size={18} className="mt-0.5 shrink-0" aria-hidden />
          <div><p className="font-medium">{b.title}</p><p className="mt-1 text-sm opacity-90">{b.text}</p></div>
        </div>
      )
    }
  }
}

function Collapse({ s }: { s: Section }) {
  const [open, setOpen] = useState(!!s.open)
  return (
    <section className="glass rounded-2xl">
      <h2>
        <button aria-expanded={open} aria-controls={`p-${s.id}`} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-lg font-semibold text-white">
          {s.title}
          <ChevronDown size={18} className={`shrink-0 text-cyan-400 transition ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h2>
      {open && <div id={`p-${s.id}`} className="space-y-4 px-5 pb-5">{s.blocks.map((b, i) => <Render key={i} b={b} />)}</div>}
    </section>
  )
}

export default function ActivityPage() {
  const { slug } = useParams()
  const idx = activities.findIndex((a) => a.slug === slug)
useEffect(() => {
  window.scrollTo(0, 0);
}, [slug]);
  if (idx < 0)
    return (
      <main className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="text-3xl font-semibold text-white">Page not found</h1>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-cyan-300"><ArrowLeft size={16} /> Back to Portfolio</Link>
      </main>
    )

  const a = activities[idx]
  const next = activities[(idx + 1) % activities.length]
  return (
    <main className="mx-auto max-w-4xl px-5 pb-40 pt-10">
      <Link to="/" state={{ scroll: 'activities' }} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5">
        <ArrowLeft size={16} /> Back to Portfolio
      </Link>

      <header className="mt-8">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 text-cyan-300 ring-1 ring-cyan-400/30"><a.icon size={26} aria-hidden /></div>
          <p className="font-mono text-sm uppercase tracking-widest text-cyan-400">Activity {a.num}</p>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{a.title}</h1>
        <p className="mt-3 text-slate-400">{a.short}</p>
        <p className={`mt-4 inline-block rounded-lg border px-3 py-1.5 text-sm font-medium ${a.statusTone === 'warn' ? 'border-amber-400/30 bg-amber-400/10 text-amber-200' : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'}`}>{a.status}</p>
        <div className="mt-4 flex flex-wrap gap-2">{a.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
        <div className="mt-5 text-sm text-slate-400"><span className="font-mono text-xs uppercase tracking-wider text-slate-500">Tools & technologies: </span>{a.tools.join(' · ')}</div>
        <div className="mt-5">
          {a.reportFile ? (
<a
  href={`${import.meta.env.BASE_URL}${a.reportFile}`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-medium text-ink-950"
>
  <FileText size={16} />
  View Full Report
</a>          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 px-5 py-3 text-sm text-slate-500"><FileText size={16} /> Report attachment pending</span>
          )}
        </div>
      </header>

      <div className="mt-10 space-y-4">
        {a.sections.map((s) => <Collapse key={s.id} s={s} />)}
        <section className="glass rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white">References</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {a.references.map((r) => (
              <li key={r.label} className="text-slate-300">
                {r.label}
                {r.url && <> <a href={r.url} target="_blank" rel="noopener noreferrer" className="break-all text-cyan-300 underline-offset-2 hover:underline">{r.url}</a></>}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap justify-between gap-3">
        <Link to="/" state={{ scroll: 'activities' }} className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><ArrowLeft size={16} /> All activities</Link>
        <Link to={`/activity/${next.slug}`} className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200">Next: Activity {next.num} <ArrowRight size={16} /></Link>
      </div>
    </main>
  )
}
