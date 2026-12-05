import { Fingerprint, HardDrive, Network, Newspaper } from 'lucide-react'
import type { Activity } from './types'

export const activities: Activity[] = [
  {
    slug: 'nice-framework',
    num: '01',
    title: 'Digital Forensics Workforce — NICE Framework',
    short: 'An analysis of professional digital forensics work roles, responsibilities, and competency requirements using the NICE Workforce Framework.',
    status: 'Framework Analysis',
    statusTone: 'ok',
    icon: Fingerprint,
    tags: ['NICE Framework', 'Work Roles', 'KSTs', 'Gap Analysis'],
    tools: ['NICE Framework Components v2.2.0', 'Competency mapping', 'Presentation'],
    sections: [
      { id: 'overview', title: 'Project overview', open: true, blocks: [
        { t: 'p', text: 'This activity studies how the NICE Workforce Framework describes professional work in digital forensics and investigation, and relates those descriptions to technical learning and professional development.' },
        { t: 'callout', tone: 'info', title: 'Scope', text: 'Three work roles were selected for comparison. Role IDs are taken from the activity brief; individual KST statement IDs are intentionally not reproduced.' },
      ] },
      { id: 'objectives', title: 'Objectives & learning outcomes', open: true, blocks: [{ t: 'list', items: [
        'Understand the structure and purpose of the NICE Framework.',
        'Compare digital forensics and investigation work roles.',
        'Identify knowledge and skills associated with forensic responsibilities.',
        'Relate role requirements to technical learning and professional development.',
      ] }] },
      { id: 'roles', title: 'Selected work roles', open: true, blocks: [{ t: 'table', head: ['Work role', 'Role ID', 'Focus'], rows: [
        ['Digital Forensics', 'PD-WRL-002', 'Examination of digital evidence using forensic methods and tools.'],
        ['Digital Evidence Analysis', 'IN-WRL-002', 'Analysis and interpretation of digital evidence.'],
        ['Cybercrime Investigation', 'IN-WRL-001', 'Investigation of cyber incidents and collection of relevant information.'],
      ] }] },
      { id: 'kst', title: 'Knowledge, Skills and Tasks (KSTs)', blocks: [
        { t: 'p', text: 'Within NICE, a work role is described through the tasks performed and the knowledge and skills needed to perform them. The table explains the relationship conceptually; the examples are illustrative and are not quotations of official statements.' },
        { t: 'table', head: ['Element', 'Meaning', 'Forensic relevance (illustrative)'], rows: [
          ['Task', 'A unit of work the role performs.', 'Examining a piece of evidence with an appropriate method.'],
          ['Knowledge', 'Understanding required to do the work correctly.', 'Evidence-handling principles; how protocols and storage behave.'],
          ['Skill', 'Demonstrated ability to apply tools or methods.', 'Operating analysis tools and documenting results reproducibly.'],
        ] },
      ] },
      { id: 'analysis', title: 'Technical analysis — comparing the roles', blocks: [
        { t: 'table', head: ['Dimension', 'Digital Forensics', 'Digital Evidence Analysis', 'Cybercrime Investigation'], rows: [
          ['Primary orientation', 'Examining evidence', 'Interpreting evidence', 'Investigating incidents'],
          ['Typical output', 'Examination results', 'Analytical conclusions', 'Collected information on incidents'],
          ['Evidence stage emphasised', 'Examination', 'Analysis & verification', 'Identification & collection'],
        ] },
        { t: 'callout', tone: 'warn', title: 'Mapping boundary', text: 'No exact KST statement IDs and no unsupported competency mappings are claimed here. A formal mapping must cite the official NICE Framework Components v2.2.0 data.' },
      ] },
      { id: 'gap', title: 'Professional development gap analysis', blocks: [
        { t: 'table', head: ['Area', 'Development direction'], rows: [
          ['Evidence handling & chain of custody', 'Practise acquisition, hashing and documentation in a supervised lab.'],
          ['Network and host examination', 'Apply Wireshark and Linux tooling to authorised sample evidence.'],
          ['Reporting', 'Write reproducible, standards-aligned forensic reports.'],
          ['Legal & ethical context', 'Study lawful acquisition and evidence admissibility principles.'],
        ] },
        { t: 'p', text: 'This is a planning framework for self-development, not a rating of proficiency.' },
      ] },
      { id: 'deliverables', title: 'Deliverables', blocks: [{ t: 'list', items: ['Technical report', 'Presentation', 'Competency mapping', 'Professional development gap analysis'] }] },
      { id: 'limits', title: 'Limitations & validation status', blocks: [{ t: 'list', items: [
        'Comparison is based on role summaries, not an exhaustive KST-by-KST mapping.',
        'The framework describes roles generally; actual job requirements vary by employer.',
      ] }] },
    ],
    references: [{ label: 'NICE Framework Components, Version 2.2.0, April 28, 2025.' }],
  },
  {
    slug: 'network-forensics-lab',
    num: '02',
    title: 'Design and Development of a Network Forensics Laboratory',
    short: 'A reproducible laboratory design and workflow for examining captured network traffic with Kali Linux and Wireshark.',
    status: 'Laboratory Design — Practical Validation Pending',
    statusTone: 'warn',
    icon: Network,
    tags: ['Network Forensics', 'Wireshark', 'Kali Linux', 'PCAP'],
    tools: ['Kali Linux', 'Wireshark', 'Authorised PCAP evidence file', 'Dedicated case workspace'],
    reportFile: 'reports/activity2-report.pdf',
    sections: [
      { id: 'validation', title: 'Validation status', open: true, blocks: [
        { t: 'callout', tone: 'warn', title: 'Laboratory Design — Practical Validation Pending', text: 'This portfolio contains the laboratory design and reproducible workflow only. Packet-level examination, verified findings and execution screenshots have not yet been supplied. No IP addresses, packets, command outputs or results are presented.' },
      ] },
      { id: 'scenario', title: 'Scenario & topic', open: true, blocks: [
        { t: 'p', text: 'A company suspects that suspicious network communication occurred between an internal workstation and an external server. The investigator must examine captured network traffic to identify unusual connections, inspect protocols, and document findings.' },
        { t: 'p', text: 'Chosen topic: Network Forensics.' },
      ] },
      { id: 'environment', title: 'Proposed environment', blocks: [{ t: 'list', items: [
        'Kali Linux', 'Wireshark', 'Authorised PCAP evidence file',
        'Dedicated case workspace with evidence, notes, results and screenshots folders',
      ] }] },
      { id: 'workflow', title: 'Laboratory workflow', open: true, blocks: [
        { t: 'flow', items: ['Preparation', 'Evidence intake', 'Traffic analysis', 'Verification', 'Reporting'] },
        { t: 'steps', items: [
          { title: 'Preparation', points: ['Create a case workspace.', 'Confirm tool availability.'] },
          { title: 'Evidence intake', points: ['Preserve the original PCAP.', 'Record the source and integrity information.'] },
          { title: 'Traffic analysis', points: ['Inspect protocol hierarchy.', 'Review endpoints and conversations.', 'Examine DNS and TCP communication.', 'Inspect relevant application-layer traffic and streams.'] },
          { title: 'Verification', points: ['Re-check observations against packet details and timestamps.'] },
          { title: 'Reporting', points: ['Document methods, findings, limitations and recommendations.'] },
        ] },
      ] },
      { id: 'templates', title: 'Reproducible command & filter templates', blocks: [
        { t: 'p', text: 'Generic templates for the workflow. They are not outputs and imply no findings.' },
        { t: 'code', label: 'Workspace and integrity record (shell)', text: 'mkdir -p case01/evidence case01/notes case01/results case01/screenshots\ncp /path/to/original.pcap case01/evidence/\nsha256sum case01/evidence/original.pcap | tee case01/notes/hash.txt\nchmod a-w case01/evidence/original.pcap' },
        { t: 'code', label: 'Example Wireshark display filters', text: 'dns\ntcp.flags.syn == 1 && tcp.flags.ack == 0\nhttp.request\nip.addr == <ADDRESS-UNDER-REVIEW>' },
      ] },
      { id: 'checklist', title: 'Practical Validation Checklist', open: true, blocks: [
        { t: 'p', text: 'Evidence to add after the real laboratory session:' },
        { t: 'checklist', items: [
          'Source and authorisation of the PCAP file',
          'SHA-256 hash recorded at intake and re-checked later',
          'Tool versions (Kali Linux, Wireshark)',
          'Screenshots: protocol hierarchy, endpoints, conversations',
          'Screenshots and notes: DNS and TCP observations with packet numbers and timestamps',
          'Followed streams and application-layer observations',
          'Verification notes cross-checked against packet details',
          'Final report with limitations and recommendations',
        ] },
      ] },
      { id: 'limits', title: 'Limitations', blocks: [{ t: 'list', items: ['No verified findings are available at this stage.', 'Conclusions will depend on the authorised evidence file used.'] }] },
    ],
    references: [{ label: 'Wireshark and Kali Linux official documentation (to be cited with versions after the practical session).' }],
  },
  {
    slug: 'october-advertising-incident',
    num: '03',
    title: 'Digital Forensic Investigation of the 6th of October District Advertising Incident',
    short: 'An open-source case assessment separating official statements, secondary reporting, hypotheses and unavailable evidence.',
    status: 'Open-Source Case Assessment',
    statusTone: 'warn',
    icon: Newspaper,
    tags: ['Incident Response', 'Evidence Sources', 'Timeline', 'Preservation'],
    tools: ['Open-source research', 'Provisional timeline', 'Evidence source mapping'],
    reportFile: 'reports/activity3-report.pdf',
    sections: [
      { id: 'legend', title: 'How to read this case', open: true, blocks: [
        { t: 'table', head: ['Label', 'Meaning'], rows: [
          ['{official}Official', 'Stated publicly by the Egyptian Ministry of Interior.'],
          ['{secondary}Secondary', 'Reported by media outlets; not independently verified here.'],
          ['{hypothesis}Hypothesis', 'A possible explanation that is NOT confirmed.'],
          ['{unavailable}Unavailable', 'Evidence that exists in principle but was not available.'],
        ] },
        { t: 'callout', tone: 'warn', title: 'Limitations', text: 'This is an open-source assessment. No provider internal logs, original forensic images or investigative case files were available. No independent technical attribution is claimed and no forensic findings are invented.' },
      ] },
      { id: 'overview', title: 'Case overview', open: true, blocks: [
        { t: 'p', text: 'On 29 October 2026, inappropriate material was broadcast on a digital advertising screen along the 26 July Corridor in Giza, toward 6th of October City.' },
        { t: 'p', text: 'The Egyptian Ministry of Interior publicly reported that the local advertising operator used an international electronic content-distribution provider and that the provider website had been compromised. The Ministry also stated that screens in several countries were affected simultaneously. The operator suspended broadcasts while the issue was addressed and legal procedures were initiated.' },
      ] },
      { id: 'objectives', title: 'Investigation objectives', blocks: [{ t: 'list', items: [
        'Gather and assess public information from official and media sources.',
        'Separate verified statements from third-party reporting and unconfirmed hypotheses.',
        'Identify systems, accounts, logs and visual records that could provide digital evidence.',
        'Build a provisional incident timeline.',
        'Identify evidence gaps.',
        'Recommend lawful evidence acquisition and preservation.',
      ] }] },
      { id: 'timeline', title: 'Provisional incident timeline', open: true, blocks: [{ t: 'timeline', items: [
        { when: '29 Oct 2026', text: 'Inappropriate material broadcast on an advertising screen, 26 July Corridor, Giza.', cls: 'official' },
        { when: '29 Oct 2026', text: 'Ministry of Interior publishes a statement on the incident and the reported provider-website compromise.', cls: 'official' },
        { when: '29 Oct 2026', text: 'Masrawy reports on the incident.', cls: 'secondary' },
        { when: '30 Oct 2026', text: 'Ahram Online reports on the incident and its reported cause.', cls: 'secondary' },
        { when: 'Not stated', text: 'Exact broadcast times, duration, and operator suspension time.', cls: 'unavailable' },
      ] }] },
      { id: 'evidence', title: 'Potential evidence sources', blocks: [{ t: 'table', head: ['Source', 'Why it matters', 'Status'], rows: [
        ['Content platform logs', 'Uploads, edits, publishing actions', '{unavailable}Unavailable'],
        ['Advertising CMS records', 'Content scheduling and approval history', '{unavailable}Unavailable'],
        ['Display controller logs', 'What each screen received and played', '{unavailable}Unavailable'],
        ['Network infrastructure logs', 'Connections to controllers and platform', '{unavailable}Unavailable'],
        ['Account and authentication records', 'Logins, sessions, privilege use', '{unavailable}Unavailable'],
        ['Original public photos and videos', 'Visual record of displayed content; provenance must be verified', '{secondary}Public, provenance unverified'],
      ] }] },
      { id: 'hypotheses', title: 'Technical hypotheses — NOT CONFIRMED', open: true, blocks: [
        { t: 'callout', tone: 'warn', title: 'Not confirmed', text: 'The items below are investigative leads only. None is established by available evidence.' },
        { t: 'table', head: ['Hypothesis', 'Would be tested with'], rows: [
          ['{hypothesis}Provider website or platform compromise', 'Platform access and change logs'],
          ['{hypothesis}Privileged account or session compromise', 'Authentication and session records'],
          ['{hypothesis}Web application or server exploitation', 'Web server and application logs'],
          ['{hypothesis}Local insider or controller access', 'Controller and local access logs'],
        ] },
      ] },
      { id: 'preservation', title: 'Evidence preservation plan', blocks: [{ t: 'steps', items: [
        { title: 'Legal basis', points: ['Act only through lawful requests and authorised parties.'] },
        { title: 'Preserve', points: ['Issue preservation requests for platform, CMS, controller, network and authentication logs.', 'Secure original photos and videos with provenance.'] },
        { title: 'Acquire', points: ['Collect copies with hashes and a documented chain of custody.'] },
        { title: 'Correlate', points: ['Synchronise timestamps across sources before building the timeline.'] },
      ] }] },
      { id: 'recommendations', title: 'Security recommendations', blocks: [{ t: 'list', items: [
        'Multi-factor authentication', 'Least privilege', 'Network segmentation', 'Signed and approved content packages',
        'Immutable audit logs', 'Secure update procedures', 'Centralised monitoring', 'Rollback capability', 'Emergency content-disable mechanism',
      ] }] },
    ],
    references: [
      { label: 'Egyptian Ministry of Interior, 29 October 2026.', url: 'https://moi.gov.eg/news/getdetails?newsId=bbfb00a8-b8e2-4c10-81bd-161ba437d035' },
      { label: 'Ahram Online, 30 October 2026.', url: 'https://english.ahram.org.eg/NewsContent/1/1233/581254/Egypt/Courts-amp%3B-Law/Egypt-traces-Giza-billboard-hack-to-breach-affecti.aspx' },
      { label: 'Masrawy, 29 October 2026.', url: 'https://www.masrawy.com/news/news_cases/details/2026/10/29/3070716' },
    ],
  },
  {
    slug: 'media-sanitization',
    num: '04',
    title: 'Storage Media Sanitization Based on NIST SP 800-88',
    short: 'Technical analysis of Clear, Purge and Destroy, and a controlled procedure for HDD, SSD and USB flash media.',
status: 'Virtual Demonstration Completed – Physical Device Validation Pending',    statusTone: 'warn',
    icon: HardDrive,
    tags: ['NIST SP 800-88 Rev. 2', 'Clear / Purge / Destroy', 'HDD', 'SSD', 'USB'],
    tools: ['NIST SP 800-88 Rev. 2', 'Manufacturer documentation', 'Instructor-approved test media'],
    reportFile: 'reports/Activity_4_Practical_Demonstration_Virtual_Media_Ahmed_Mohamed_Ali.pdf',
    sections: [
      { id: 'validation', title: 'Validation status', open: true, blocks: [
        { t: 'callout', tone: 'warn', title: 'Virtual Sanitization Demonstration Completed', text: 'A controlled virtual-media sanitization demonstration was completed using an 8 MiB test image. The image was overwritten with zeroes and verified through a full read-back inspection. The verification result was PASS. This exercise demonstrates the sanitization workflow in a virtual environment; physical-device validation remains pending.',},
      ] },
      { id: 'purpose', title: 'Purpose', open: true, blocks: [
        { t: 'p', text: 'Secure sanitization prevents sensitive data from being recovered when media is reused, transferred or disposed of. The method must be chosen according to media technology, data sensitivity, device support and intended disposition.' },
      ] },
      { id: 'standard', title: 'The NIST standard', blocks: [
        { t: 'p', text: 'The reference is NIST SP 800-88 Rev. 2, published September 26, 2025. The revision focuses on a media sanitization program and refers to evolving industry standards and approved methods for technique details.' },
        { t: 'callout', tone: 'info', title: 'No universal command', text: 'No single command or method is presented as suitable for every HDD, SSD or USB device.' },
      ] },
      { id: 'outcomes', title: 'Sanitization outcomes', open: true, blocks: [{ t: 'table', head: ['Outcome', 'Description', 'Notes'], rows: [
        ['CLEAR', 'Logical techniques intended to protect against recovery through standard user interfaces.', 'May suit certain approved reuse cases. Not equivalent to Purge.'],
        ['PURGE', 'More robust techniques intended to make recovery infeasible using state-of-the-art laboratory techniques.', 'Depends on storage technology and validated supported techniques.'],
        ['DESTROY', 'Physical destruction that prevents future use and makes recovery infeasible.', 'Must follow controlled institutional safety procedures.'],
      ] }] },
      { id: 'media', title: 'Media classification', open: true, blocks: [{ t: 'table', head: ['Media', 'Record', 'Considerations'], rows: [
        ['HDD', 'Manufacturer, model, serial, capacity, interface, magnetic technology', 'Supported overwrite-based Clear or supported Purge methods according to device and applicable standard.'],
        ['SSD', 'Manufacturer, model, serial, capacity, SATA/NVMe interface, flash technology', 'Manufacturer-supported sanitize or secure-erase capabilities. Ordinary overwriting may not reach all flash cells because of wear levelling.'],
        ['USB flash', 'Manufacturer, model, serial if exposed, capacity, interface', 'Use only a supported, validated capability. If adequate sanitization cannot be verified, do not claim success or recommend reuse for sensitive data.'],
      ] }] },
      { id: 'factors', title: 'Decision factors', blocks: [{ t: 'list', items: [
        'Data sensitivity', 'Storage technology', 'Device-specific sanitization support', 'Reuse, transfer or disposal plan', 'Manufacturer documentation', 'Verification capability',
      ] }] },
      { id: 'procedure', title: 'Controlled practical procedure', blocks: [
        { t: 'flow', items: ['Approved media', 'Identify', 'Confirm no retention', 'Select method', 'Execute', 'Record', 'Verify'] },
        { t: 'list', items: [
          'Use instructor-approved test media only.',
          'Record device identification details.',
          'Confirm that no data must be retained.',
          'Select an appropriate supported method.',
          'Execute using approved utilities or equipment.',
          'Record tool version, settings, time, warnings and logs.',
          'Verify the result and document limitations.',
        ] },
      ] },
      { id: 'checklist', title: 'Evidence required after an approved exercise', open: true, blocks: [{ t: 'checklist', items: [
        'Instructor approval and test-media authorisation',
        'Device identification record (manufacturer, model, serial where exposed, capacity, interface)',
        'Selected method with justification from manufacturer documentation',
        'Tool name, version and settings',
        'Execution log and any warnings',
        'Verification result and its limitations',
        'Screenshots and sanitization record (only if genuinely produced)',
      ] }] },
    ],
    references: [{ label: 'NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization, 26 September 2025.', url: 'https://csrc.nist.gov/pubs/sp/800/88/r2/final' }],
  },
]
