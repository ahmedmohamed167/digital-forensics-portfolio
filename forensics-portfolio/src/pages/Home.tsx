import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Github, GraduationCap, Mail, ShieldCheck } from 'lucide-react'
import { activities } from '../data/activities'
import { education, outcomes, skills, student, workflow } from '../data/profile'
import { EMAIL, GITHUB_URL } from '../config'
import { Heading, Reveal, Tag } from '../components/ui'
import { scrollToId } from '../lib/scroll'

const btn = 'inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition'

function GithubButton({ className = '' }: { className?: string }) {
  if (!GITHUB_URL)
    return (
      <span title="Set GITHUB_URL in src/config.ts" aria-disabled className={`${btn} cursor-not-allowed border border-dashed border-white/15 text-slate-500 ${className}`}>
        <Github size={16} /> GitHub — not configured
      </span>
    )
  return (
    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={`${btn} border border-white/15 text-slate-200 hover:bg-white/5 ${className}`}>
      <Github size={16} /> GitHub
    </a>
  )
}

export default function Home() {
  const loc = useLocation()
  useEffect(() => {
    const id = (loc.state as { scroll?: string } | null)?.scroll
    if (id) setTimeout(() => scrollToId(id), 60)
    else window.scrollTo(0, 0)
  }, [loc.state])

  return (
    <main className="mx-auto max-w-6xl px-5 pb-36">
      {/* HERO */}
      <section id="home" className="grid min-h-screen items-center gap-12 py-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Digital Forensics Academic Portfolio — 2026
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            {student.name}
          </motion.h1>
          <p className="mt-4 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-lg font-medium text-transparent sm:text-xl">
            Cybersecurity Student | Digital Forensics | Network Security
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-400">
            Exploring digital evidence, investigating security incidents, and applying forensic methodologies to real-world cybersecurity challenges.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('activities')} className={`${btn} bg-gradient-to-r from-cyan-400 to-blue-500 text-ink-950 hover:brightness-110`}>
              Explore My Work <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollToId('activities')} className={`${btn} border border-cyan-400/40 text-cyan-200 hover:bg-cyan-400/10`}>
              View Activities
            </button>
            <GithubButton />
          </div>
        </div>
        <div className="relative mx-auto grid h-64 w-64 place-items-center sm:h-80 sm:w-80" aria-hidden>
          <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-cyan-400/40" />
          <div className="absolute inset-6 rounded-full border border-blue-400/20" />
          <div className="glass grid h-40 w-40 place-items-center rounded-3xl shadow-[0_0_60px_-10px_rgba(34,211,238,.4)] sm:h-52 sm:w-52">
            <span className="bg-gradient-to-br from-cyan-300 to-blue-500 bg-clip-text font-mono text-6xl font-bold text-transparent sm:text-7xl">AM</span>
          </div>
          <ShieldCheck className="absolute -right-1 top-8 text-cyan-300" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-6 py-20">
        <Reveal>
          <Heading eyebrow="01 / Profile" title="About Me" />
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed text-slate-300">
              I am a Cybersecurity student at the Faculty of Artificial Intelligence, Egyptian Russian University. My academic interests include digital investigations, network security, evidence handling, and applying technical methods to support evidence-based conclusions.
            </p>
            <dl className="glass mt-6 grid grid-cols-2 gap-4 rounded-2xl p-5 text-sm">
              {[
                ['University', student.university],
                ['Faculty', student.faculty],
                ['Program', student.program],
                ['Student ID', student.id],
                ['Academic period', student.period],
                ['Course', student.course],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-500">{k}</dt>
                  <dd className="mt-0.5 text-slate-200">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-white"><GraduationCap size={18} className="text-cyan-400" /> Education & Training</h3>
            <ol className="relative space-y-5 border-l border-cyan-400/20 pl-6">
              {education.map((e) => (
                <li key={e.title} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-4 ring-ink-900" />
                  <p className="font-mono text-xs text-cyan-300">{e.when}</p>
                  <p className="font-medium text-white">{e.title}</p>
                  <p className="text-sm text-slate-400">{e.sub}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section id="activities" className="scroll-mt-6 py-20">
        <Reveal>
          <Heading eyebrow="02 / Coursework" title="Main Activities">
            Four Digital Forensics activities. Each card states its validation status openly.
          </Heading>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {activities.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <article className="glass group flex h-full flex-col rounded-2xl p-6 transition hover:-translate-y-1 hover:border-cyan-400/40">
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 text-cyan-300 ring-1 ring-cyan-400/30">
                    <a.icon size={22} aria-hidden />
                  </div>
                  <span className="font-mono text-4xl font-bold text-white/10">{a.num}</span>
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-widest text-cyan-400">Activity {a.num}</p>
                <h3 className="mt-1 text-xl font-semibold text-white">{a.title}</h3>
                <p className={`mt-2 text-xs font-medium ${a.statusTone === 'warn' ? 'text-amber-300' : 'text-emerald-300'}`}>{a.status}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{a.short}</p>
                <div className="mt-4 flex flex-wrap gap-2">{a.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                <Link to={`/activity/${a.slug}`} className={`${btn} mt-6 w-fit border border-cyan-400/40 text-cyan-200 group-hover:bg-cyan-400/10`}>
                  View Activity <ArrowRight size={16} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="scroll-mt-6 py-20">
        <Reveal>
          <Heading eyebrow="03 / Capabilities" title="Skills & Tools" />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="glass h-full rounded-2xl p-5">
                <s.icon className="text-cyan-400" aria-hidden />
                <h3 className="mt-3 font-semibold text-white">{s.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">{s.items.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="text-xl font-semibold text-white">Forensic Workflow</h3>
          <ol className="mt-5 flex flex-wrap items-center gap-2">
            {workflow.map((w, i) => (
              <li key={w} className="flex items-center gap-2">
                <span className="glass rounded-lg px-3 py-2 text-sm text-slate-200"><span className="mr-2 font-mono text-xs text-cyan-400">{i + 1}</span>{w}</span>
                {i < workflow.length - 1 && <ArrowRight size={14} className="text-slate-600" aria-hidden />}
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-2xl text-sm text-slate-400">Evidence integrity, documentation, and reproducibility are essential throughout every stage of the process.</p>
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="text-xl font-semibold text-white">Academic Learning Outcomes</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((o) => (
              <li key={o} className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-slate-200">
                <ShieldCheck size={16} className="shrink-0 text-cyan-400" aria-hidden /> {o}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-6 py-20">
        <Reveal>
          <div className="glass rounded-3xl p-8 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[.25em] text-cyan-400">04 / Contact</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{student.name}</h2>
            <p className="mt-1 text-slate-400">Cybersecurity Student — {student.university}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <GithubButton />
              {EMAIL && (
                <a href={`mailto:${EMAIL}`} className={`${btn} border border-white/15 text-slate-200 hover:bg-white/5`}>
                  <Mail size={16} /> {EMAIL}
                </a>
              )}
            </div>
          </div>
        </Reveal>
        <footer className="mt-10 text-center text-xs text-slate-500">
          © {student.year} {student.name} · Digital Forensics Academic Portfolio · Student ID {student.id}
        </footer>
      </section>
    </main>
  )
}
