import { Binary, Network, ShieldCheck, type LucideIcon } from 'lucide-react'

export const student = {
  name: 'Ahmed Mohamed Ali',
  id: '245038',
  university: 'Egyptian Russian University',
  faculty: 'Faculty of Artificial Intelligence',
  program: 'Cybersecurity',
  course: 'Digital Forensics',
  period: '2023–2027',
  year: '2026',
}

export const education = [
  { title: 'Egyptian Russian University', sub: 'Cybersecurity — Faculty of Artificial Intelligence', when: '2023–2027' },
  { title: 'KMT Industrial Services', sub: 'Industrial Training', when: 'July 2026' },
  { title: 'DEPI — Software Testing', sub: 'Training programme', when: 'June–December 2025' },
  { title: 'CCNA: Introduction to Networks', sub: 'Networking course', when: 'February 2025' },
  { title: 'C++ Problem Solving', sub: 'Programming course', when: 'July 2024' },
]

export const skills: { title: string; icon: LucideIcon; items: string[] }[] = [
  { title: 'Security & Forensics', icon: ShieldCheck, items: ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit'] },
  { title: 'Systems & Networking', icon: Network, items: ['Linux', 'Windows Server', 'Active Directory', 'Networking'] },
  { title: 'Programming & QA', icon: Binary, items: ['Python', 'C++', 'Java', 'Jira', 'Postman', 'Selenium'] },
]

export const workflow = ['Identification', 'Preservation', 'Acquisition', 'Examination', 'Analysis', 'Verification', 'Reporting']

export const outcomes = [
  'Digital evidence awareness',
  'Forensic methodology',
  'Network traffic analysis concepts',
  'Incident investigation',
  'Evidence preservation',
  'Technical documentation',
  'Standards-based decision making',
  'Ethical and legal awareness',
]
