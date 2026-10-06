// Replace with the URL of your main portfolio site.
export const portfolioUrl = '/'

export const meta = [
  { label: 'Role', value: 'Product / UI-UX Designer' },
  { label: 'Timeline', value: '2020 – 2024' },
  { label: 'Platforms', value: 'iOS · Android · Web' },
  { label: 'Scope', value: '3 role-based accounts' },
]

export const snapshot = [
  { value: '19,250', label: 'registered users', note: '19,026 seafarers · 204 companies' },
  { value: '42%', label: 'stickiness (WAU/MAU)', note: 'niche job platform benchmark: 25–35%' },
  { value: '84%', label: 'mobile usage', note: 'Android 43% · iOS 40%' },
  { value: '~860', label: 'peak signups / month', note: 'after the onboarding flow update' },
]

export const phases = [
  {
    year: 'Year 1',
    title: 'Seafarer Foundation',
    items: [
      'Domain research',
      'User interviews',
      'Information architecture',
      'Core user flows',
      'MVP scope',
    ],
  },
  {
    year: 'Year 2',
    title: 'Build & Release Core',
    items: [
      'Prototyping',
      'Usability testing',
      'Release',
      'Feedback loop',
      'Tracking plan',
      'Employers profile creation',
    ],
  },
  {
    year: 'Year 3',
    title: 'Expansion & Governance',
    items: [
      'Permissions design',
      'Admin workflows',
      'Billing UX',
      'Cross-platform parity',
      'Operational metrics',
      'Paid services',
    ],
  },
  {
    year: 'Year 4',
    title: 'Optimization & Scaling',
    items: [
      'Design system maturity',
      'UX refinement',
      'Analytics dashboards',
      'Release hardening',
    ],
  },
]

export const insights = [
  {
    data: '84% mobile',
    insight: 'Seafarers manage their careers from phones, often with unstable connectivity.',
    decision: 'Mobile-first: seafarer flows were designed for the phone first, web came second.',
  },
  {
    data: '19,026 seafarers vs 204 companies',
    insight: 'Supply far outweighs demand, so employer time is the scarce resource.',
    decision: 'Employer tools optimized for fast screening: scannable candidate cards, one-click shortlist and chat.',
  },
  {
    data: '355K anonymous sessions',
    insight: 'Most visitors browse vacancies for a long time before they sign up.',
    decision: 'Public vacancy browsing and a lightweight sign-up, with the heavy profile data collected progressively.',
  },
]

export const decisions = [
  {
    title: 'Progressive profile completion',
    problem:
      'A maritime profile means passports, visas, certificates and sea service records. Asking for it all at sign-up kills onboarding.',
    decision:
      'A modular profile with a visible completion status. Seafarers can upload photos of documents and let NextShip managers fill in the fields.',
    result: '61% profile completion · 73% document upload rate',
  },
  {
    title: 'Trust signals on every candidate card',
    problem:
      'Shipowners decide in seconds. Hunting through long profiles for availability and valid documents slows hiring.',
    decision:
      'Cards surface current status (at sea / on vacation), date available, visas and document expiry, with expired documents flagged in red.',
    result: '52% company response rate · search to shortlist in one session',
  },
  {
    title: 'Roles and permissions as a product feature',
    problem:
      'Crew agencies work as teams: owners, managers, operators and accountants need different access to billing, vacancies and chat.',
    decision:
      'A role-permission matrix (can edit / can view / no rights) plus a restricted-rights view, so every role sees only what it can act on.',
    result: 'One company account safely shared across a whole crew agency',
  },
  {
    title: 'Paid services that feel like a toolkit',
    problem:
      'Monetization had to add value without gating the core job-search flow.',
    decision:
      'A Store with four optional services (visibility, personal status, early access, activity tracking) priced per month, each explained by its outcome.',
    result: 'A clear paid layer on top of a free core',
  },
]

export const principles = [
  {
    title: 'Clarity under density',
    text: 'structured layouts for long profiles and document sets.',
  },
  {
    title: 'Trust by design',
    text: 'verification cues, expiry visibility, and moderation controls.',
  },
  {
    title: 'Action-first UX',
    text: 'search, apply, message, shortlist, and manage status without friction.',
  },
]

export const impact = [
  { value: '19,250', label: 'Registered users', note: 'in 2 years, mostly organic' },
  { value: '~350', label: 'New signups / month', note: 'peak ~860 after onboarding update' },
  { value: '1,468', label: 'Monthly active users', note: 'WAU 610' },
  { value: '42%', label: 'Stickiness', note: 'vs 25–35% niche benchmark' },
  { value: '61%', label: 'Profile completion', note: 'of registered seafarers' },
  { value: '73%', label: 'Document upload rate', note: 'despite heavy data entry' },
  { value: '34%', label: 'Application rate', note: 'of monthly active users' },
  { value: '52%', label: 'Company response rate', note: 'to seafarer applications' },
]

export const nextSteps = [
  {
    title: 'Lifecycle re-engagement',
    text: 'D30 retention sits around 18%. Smart reminders for expiring documents and new matching vacancies are the clearest lever.',
  },
  {
    title: 'Grow the employer side',
    text: 'With 204 companies for 19K seafarers, the next design effort belongs to employer onboarding and activation.',
  },
  {
    title: 'Close the loop on hiring',
    text: 'Track confirmed hires end-to-end to prove marketplace value, not just activity.',
  },
]
