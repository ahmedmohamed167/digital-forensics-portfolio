export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-900">
      <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]" />
      <div className="absolute right-0 top-1/3 h-[360px] w-[360px] rounded-full bg-cyan-400/10 blur-[110px]" />
      <div className="bg-grid absolute inset-0" />
      <div className="scan absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
    </div>
  )
}
