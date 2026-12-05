import type { LucideIcon } from 'lucide-react'

export type Block =
  | { t: 'p'; text: string }
  | { t: 'list'; items: string[] }
  | { t: 'checklist'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'steps'; items: { title: string; points: string[] }[] }
  | { t: 'flow'; items: string[] }
  | { t: 'timeline'; items: { when: string; text: string; cls: string }[] }
  | { t: 'code'; label: string; text: string }
  | { t: 'callout'; tone: 'info' | 'warn' | 'ok'; title: string; text: string }

export type Section = { id: string; title: string; open?: boolean; blocks: Block[] }

export type Activity = {
  slug: string
  num: string
  title: string
  short: string
  status: string
  statusTone: 'ok' | 'warn'
  icon: LucideIcon
  tags: string[]
  tools: string[]
  sections: Section[]
  references: { label: string; url?: string }[]
  reportFile?: string // e.g. 'reports/activity-01.pdf' (file must exist in /public/reports)
}
