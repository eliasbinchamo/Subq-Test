import type {
  Application,
  ApplicationStatus,
  Company,
  Interview,
  Job,
  JobSkill,
  JobType,
  Notification,
  SavedJob,
  Skill,
  User,
  WorkMode,
  ExperienceLevel,
} from './types'

/* ------------------------------------------------------------------ */
/* Dates                                                               */
/* ------------------------------------------------------------------ */

const NOW = new Date()

function daysAgo(days: number, hours = 0): string {
  const d = new Date(NOW)
  d.setDate(d.getDate() - days)
  d.setHours(d.getHours() - hours)
  return d.toISOString()
}

function daysAhead(days: number, hour = 10): string {
  const d = new Date(NOW)
  d.setDate(d.getDate() + days)
  d.setHours(hour, 0, 0, 0)
  return d.toISOString()
}

const joined = (days: number) => daysAgo(days)

/* ------------------------------------------------------------------ */
/* Users                                                               */
/* ------------------------------------------------------------------ */

export const users: User[] = [
  {
    id: 'u_1',
    email: 'daniel@monospace.dev',
    fullName: 'Daniel Cho',
    role: 'employer',
    headline: 'Head of Talent at Monospace',
    location: 'San Francisco, CA',
    createdAt: joined(420),
  },
  {
    id: 'u_2',
    email: 'sofia@lumen.fi',
    fullName: 'Sofia Reyes',
    role: 'employer',
    headline: 'People Lead at Lumen',
    location: 'New York, NY',
    createdAt: joined(390),
  },
  {
    id: 'u_3',
    email: 'maya.chen@example.com',
    fullName: 'Maya Chen',
    role: 'job_seeker',
    headline: 'Product Designer · Design systems',
    location: 'San Francisco, CA',
    createdAt: joined(210),
  },
  {
    id: 'u_4',
    email: 'jonah.park@example.com',
    fullName: 'Jonah Park',
    role: 'job_seeker',
    headline: 'Frontend Engineer',
    location: 'Seattle, WA',
    createdAt: joined(180),
  },
  {
    id: 'u_5',
    email: 'priya.n@example.com',
    fullName: 'Priya Natarajan',
    role: 'job_seeker',
    headline: 'Product Manager',
    location: 'New York, NY',
    createdAt: joined(160),
  },
  {
    id: 'u_6',
    email: 'marcus.webb@example.com',
    fullName: 'Marcus Webb',
    role: 'job_seeker',
    headline: 'Design Lead',
    location: 'Austin, TX',
    createdAt: joined(140),
  },
  {
    id: 'u_7',
    email: 'elena.rossi@example.com',
    fullName: 'Elena Rossi',
    role: 'job_seeker',
    headline: 'Systems Designer',
    location: 'San Francisco, CA',
    createdAt: joined(120),
  },
  {
    id: 'u_8',
    email: 'sam.okafor@example.com',
    fullName: 'Sam Okafor',
    role: 'job_seeker',
    headline: 'Full Stack Engineer',
    location: 'Remote',
    createdAt: joined(95),
  },
  {
    id: 'u_9',
    email: 'aisha@fieldnote.app',
    fullName: 'Aisha Bell',
    role: 'employer',
    headline: 'Co-founder at Fieldnote',
    location: 'Remote',
    createdAt: joined(360),
  },
  {
    id: 'u_10',
    email: 'tomas@arcstudio.co',
    fullName: 'Tomás Rivera',
    role: 'employer',
    headline: 'Creative Director at Arc Studio',
    location: 'Los Angeles, CA',
    createdAt: joined(300),
  },
  {
    id: 'u_11',
    email: 'hannah@polaranalytics.io',
    fullName: 'Hannah Kim',
    role: 'employer',
    headline: 'VP People at Polar Analytics',
    location: 'Seattle, WA',
    createdAt: joined(280),
  },
  {
    id: 'u_12',
    email: 'david@cobalthealth.com',
    fullName: 'David Mensah',
    role: 'employer',
    headline: 'Engineering Manager at Cobalt Health',
    location: 'Boston, MA',
    createdAt: joined(250),
  },
  {
    id: 'u_13',
    email: 'laura@tidepool.eco',
    fullName: 'Laura Voss',
    role: 'employer',
    headline: 'Operations Lead at Tidepool',
    location: 'Portland, OR',
    createdAt: joined(230),
  },
  {
    id: 'u_14',
    email: 'kenji@paperplane.app',
    fullName: 'Kenji Mori',
    role: 'employer',
    headline: 'CTO at Paperplane',
    location: 'Chicago, IL',
    createdAt: joined(200),
  },
]

export const DEMO_SEEKER_ID = 'u_3'
export const DEMO_EMPLOYER_ID = 'u_1'
export const DEMO_COMPANY_ID = 'c_1'

/* ------------------------------------------------------------------ */
/* Companies                                                           */
/* ------------------------------------------------------------------ */

export const companies: Company[] = [
  {
    id: 'c_1',
    ownerId: 'u_1',
    name: 'Monospace',
    slug: 'monospace',
    website: 'https://monospace.dev',
    description:
      'Monospace builds tools for people who make software. Our design system and developer platform are used by product teams at thousands of companies, from two-person startups to public enterprises. We are a small, senior team in San Francisco that cares deeply about craft, documentation, and the quiet details that make software feel inevitable.',
    industry: 'Developer Tools',
    companySize: '51-200',
    foundedYear: 2019,
    location: 'San Francisco, CA',
    createdAt: joined(1500),
  },
  {
    id: 'c_2',
    ownerId: 'u_2',
    name: 'Lumen',
    slug: 'lumen',
    website: 'https://lumen.fi',
    description:
      'Lumen is a financial technology company making money feel legible. We build accounting and treasury products for independent businesses across North America, and we sweat the boring parts: reconciliation, compliance, and clarity. Headquartered in New York with a small remote crew.',
    industry: 'Fintech',
    companySize: '201-500',
    foundedYear: 2016,
    location: 'New York, NY',
    createdAt: joined(1600),
  },
  {
    id: 'c_3',
    ownerId: 'u_9',
    name: 'Fieldnote',
    slug: 'fieldnote',
    website: 'https://fieldnote.app',
    description:
      'Fieldnote is a calm place to think. We make a networked notes app for researchers, writers, and teams who work in public. Fully remote, async-first, and deliberately small.',
    industry: 'Productivity',
    companySize: '11-50',
    foundedYear: 2021,
    location: 'Remote',
    createdAt: joined(900),
  },
  {
    id: 'c_4',
    ownerId: 'u_10',
    name: 'Arc Studio',
    slug: 'arc-studio',
    website: 'https://arcstudio.co',
    description:
      'Arc Studio is an independent design practice and software studio in Los Angeles. We partner with cultural institutions and ambitious product teams, and we publish our own tools for motion and brand work.',
    industry: 'Design & Creative',
    companySize: '11-50',
    foundedYear: 2018,
    location: 'Los Angeles, CA',
    createdAt: joined(1200),
  },
  {
    id: 'c_5',
    ownerId: 'u_11',
    name: 'Polar Analytics',
    slug: 'polar-analytics',
    website: 'https://polaranalytics.io',
    description:
      'Polar turns messy operational data into decisions. Our warehouse-native analytics platform serves retail, logistics, and climate teams who need answers they can defend. Seattle-based with a hybrid schedule.',
    industry: 'Data & Analytics',
    companySize: '51-200',
    foundedYear: 2017,
    location: 'Seattle, WA',
    createdAt: joined(1100),
  },
  {
    id: 'c_6',
    ownerId: 'u_12',
    name: 'Cobalt Health',
    slug: 'cobalt-health',
    website: 'https://cobalthealth.com',
    description:
      'Cobalt Health builds the connective tissue for outpatient care: scheduling, records, and billing that clinicians actually enjoy using. We are clinician-led and headquartered in Boston.',
    industry: 'Healthcare',
    companySize: '201-500',
    foundedYear: 2015,
    location: 'Boston, MA',
    createdAt: joined(1300),
  },
  {
    id: 'c_7',
    ownerId: 'u_13',
    name: 'Tidepool',
    slug: 'tidepool',
    website: 'https://tidepool.eco',
    description:
      'Tidepool measures what the climate transition actually changes. Our platform tracks water, energy, and land data for utilities and municipalities. Portland, Oregon, with field teams across the West.',
    industry: 'Climate Tech',
    companySize: '51-200',
    foundedYear: 2020,
    location: 'Portland, OR',
    createdAt: joined(800),
  },
  {
    id: 'c_8',
    ownerId: 'u_14',
    name: 'Paperplane',
    slug: 'paperplane',
    website: 'https://paperplane.app',
    description:
      'Paperplane moves physical things with software. Our logistics platform coordinates freight for mid-market shippers, and our operations team sits alongside engineering in Chicago.',
    industry: 'Logistics',
    companySize: '201-500',
    foundedYear: 2014,
    location: 'Chicago, IL',
    createdAt: joined(1400),
  },
]

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

const skillNames = [
  'Figma',
  'Design Systems',
  'Prototyping',
  'React',
  'TypeScript',
  'CSS',
  'Node.js',
  'PostgreSQL',
  'GraphQL',
  'Python',
  'dbt',
  'SQL',
  'Product Strategy',
  'Roadmapping',
  'User Research',
  'Motion Design',
  'Brand Design',
  'Go',
  'Kubernetes',
  'Security',
  'Accessibility',
  'Data Visualization',
  'Customer Success',
  'Stakeholder Management',
  'Operations',
  'Clinical Workflows',
  'Communication',
]

export const skills: Skill[] = skillNames.map((name, i) => ({
  id: `s_${i + 1}`,
  name,
}))

const skillId = (name: string) => skills.find((s) => s.name === name)!.id

/* ------------------------------------------------------------------ */
/* Jobs                                                                */
/* ------------------------------------------------------------------ */

interface JobSeed {
  id: string
  companyId: string
  postedBy: string
  title: string
  category: string
  location: string
  workMode: WorkMode
  experienceLevel: ExperienceLevel
  salaryMin: number
  salaryMax: number
  postedDaysAgo: number
  featured?: boolean
  jobType?: JobType
  description: string
  requirements: string[]
  responsibilities: string[]
}

function makeJob(seed: JobSeed): Job {
  const createdAt = daysAgo(seed.postedDaysAgo, 3)
  const expires = new Date(createdAt)
  expires.setDate(expires.getDate() + 60)
  return {
    id: seed.id,
    companyId: seed.companyId,
    postedBy: seed.postedBy,
    title: seed.title,
    slug: `${seed.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${seed.id.replace('_', '')}`,
    description: seed.description,
    requirements: seed.requirements,
    responsibilities: seed.responsibilities,
    location: seed.location,
    workMode: seed.workMode,
    jobType: seed.jobType ?? 'full_time',
    experienceLevel: seed.experienceLevel,
    category: seed.category,
    salaryMin: seed.salaryMin,
    salaryMax: seed.salaryMax,
    salaryCurrency: 'USD',
    status: 'published',
    featured: seed.featured ?? false,
    expiresAt: expires.toISOString(),
    createdAt,
    updatedAt: createdAt,
  }
}

const designIntro =
  'You will shape the product surface people touch every day, working with a small team of engineers and product thinkers who prototype in the open.'

export const jobs: Job[] = [
  makeJob({
    id: 'j_1',
    companyId: 'c_1',
    postedBy: 'u_1',
    title: 'Senior Product Designer',
    category: 'Design',
    location: 'San Francisco, CA',
    workMode: 'hybrid',
    experienceLevel: 'senior',
    salaryMin: 140000,
    salaryMax: 180000,
    postedDaysAgo: 2,
    featured: true,
    description: `${designIntro}\n\nMonospace is entering a new chapter: we are rebuilding our core editor experience around collaboration. This role owns the end-to-end design of that surface, from research to the smallest interaction detail. You will report to the Head of Design and partner closely with a staff engineer and a product lead.`,
    requirements: [
      '5+ years of product design experience, with shipped B2B software',
      'A portfolio that shows rigorous interaction and systems thinking',
      'Fluency in Figma and a working knowledge of modern frontend constraints',
      'Experience running your own research, from interviews to usability tests',
      'Strong written communication — we are a writing-heavy company',
    ],
    responsibilities: [
      'Own design for the collaborative editing experience, end to end',
      'Extend and maintain our design system alongside the design systems lead',
      'Run discovery interviews and turn them into clear product bets',
      'Prototype in code or Figma to de-risk ideas before engineering',
      'Raise the quality bar through thoughtful, kind critique',
    ],
  }),
  makeJob({
    id: 'j_2',
    companyId: 'c_1',
    postedBy: 'u_1',
    title: 'Frontend Engineer',
    category: 'Engineering',
    location: 'Remote (US)',
    workMode: 'remote',
    experienceLevel: 'mid',
    salaryMin: 120000,
    salaryMax: 155000,
    postedDaysAgo: 3,
    featured: true,
    description:
      'We are looking for a frontend engineer who cares about the last ten percent: keyboard navigation, loading states, empty states, and the way a table behaves at 2,000 rows. You will work across our marketing site and product app in React and TypeScript.\n\nOur frontend team is four people. You will have real ownership, a fast review culture, and very few meetings.',
    requirements: [
      '3+ years building production React applications',
      'Strong TypeScript and CSS fundamentals',
      'Comfortable with accessibility as a default, not a ticket',
      'Experience with performance profiling in the browser',
      'Bonus: experience with design systems or rich text editors',
    ],
    responsibilities: [
      'Ship features in our product app and marketing site',
      'Hold the line on accessibility, performance, and visual quality',
      'Improve our component library and its documentation',
      'Pair with designers during early exploration',
      'Keep the build fast and the test suite trustworthy',
    ],
  }),
  makeJob({
    id: 'j_3',
    companyId: 'c_1',
    postedBy: 'u_1',
    title: 'Design Systems Lead',
    category: 'Design',
    location: 'San Francisco, CA',
    workMode: 'hybrid',
    experienceLevel: 'lead',
    salaryMin: 165000,
    salaryMax: 210000,
    postedDaysAgo: 6,
    description:
      'Our design system is the backbone of everything we ship. We are hiring a lead to own its future: tokens, components, documentation, and the human contract between design and engineering.\n\nThis is a hands-on role with one direct report. You will spend most of your week in the work, not in meetings.',
    requirements: [
      '7+ years in product design or frontend engineering, with systems ownership',
      'Deep experience with design tokens and multi-platform component libraries',
      'Ability to write clear, usable documentation',
      'A track record of driving adoption across product teams',
      'Comfortable in code (React/TypeScript) or paired closely with engineers',
    ],
    responsibilities: [
      'Set the vision and roadmap for the Monospace design system',
      'Design and review core components and interaction patterns',
      'Maintain token architecture across light and dark themes',
      'Run regular office hours and adoption reviews',
      'Mentor engineers and designers on system thinking',
    ],
  }),
  makeJob({
    id: 'j_4',
    companyId: 'c_2',
    postedBy: 'u_2',
    title: 'Product Manager, Treasury',
    category: 'Product',
    location: 'New York, NY',
    workMode: 'hybrid',
    experienceLevel: 'senior',
    salaryMin: 150000,
    salaryMax: 185000,
    postedDaysAgo: 1,
    featured: true,
    description:
      'Lumen is hiring a product manager for our treasury product line. You will own the roadmap for cash management, reconciliation, and approvals used by thousands of small businesses every week.\n\nThis is a deeply cross-functional role: you will sit with support calls, dig into transaction data, and write the specs that make complicated money flows feel obvious.',
    requirements: [
      '4+ years of product management in fintech or B2B SaaS',
      'Comfortable reading data and writing your own SQL',
      'Experience shipping regulated or money-movement products',
      'Exceptional written communication and stakeholder management',
      'A bias toward small, measurable releases',
    ],
    responsibilities: [
      'Own the treasury roadmap and quarterly outcomes',
      'Turn customer research into crisp problem statements',
      'Partner with design and engineering through delivery',
      'Define metrics and instrument every release',
      'Work with compliance and risk on requirements',
    ],
  }),
  makeJob({
    id: 'j_5',
    companyId: 'c_2',
    postedBy: 'u_2',
    title: 'Backend Engineer, Payments',
    category: 'Engineering',
    location: 'New York, NY',
    workMode: 'onsite',
    experienceLevel: 'mid',
    salaryMin: 135000,
    salaryMax: 170000,
    postedDaysAgo: 4,
    description:
      'Join the payments platform team at Lumen. You will work on the systems that move money between accounts, reconcile ledgers, and keep every transaction auditable. We run a boring, reliable stack: Postgres, Go, and a lot of tests.',
    requirements: [
      '3+ years building backend services in Go, Java, or TypeScript',
      'Strong SQL and relational modeling skills',
      'Experience with idempotency, queues, and financial ledgers',
      'Careful, test-driven habits',
      'Eligible to work in the US',
    ],
    responsibilities: [
      'Build and operate payment and reconciliation services',
      'Design schemas that stay correct under failure',
      'Review code and write runbooks for the team',
      'Partner with risk and compliance on audit requirements',
      'Improve observability for money-movement paths',
    ],
  }),
  makeJob({
    id: 'j_6',
    companyId: 'c_2',
    postedBy: 'u_2',
    title: 'Compliance Analyst',
    category: 'Finance',
    location: 'New York, NY',
    workMode: 'hybrid',
    experienceLevel: 'mid',
    salaryMin: 90000,
    salaryMax: 115000,
    postedDaysAgo: 8,
    description:
      'Lumen is looking for a compliance analyst to help us scale our financial controls without slowing down the product. You will own monitoring, review customer risk, and partner with engineering on the systems that make compliance repeatable.',
    requirements: [
      '2+ years in financial compliance, risk, or audit',
      'Working knowledge of KYC/AML and payments regulations',
      'Strong attention to detail and clear writing',
      'Comfortable working with data in spreadsheets or SQL',
    ],
    responsibilities: [
      'Review and resolve transaction monitoring alerts',
      'Run periodic KYC and enhanced due diligence reviews',
      'Partner with product teams on new features and controls',
      'Maintain policies and prepare for audits',
      'Summarize risk trends for leadership',
    ],
  }),
  makeJob({
    id: 'j_7',
    companyId: 'c_3',
    postedBy: 'u_9',
    title: 'Full Stack Engineer',
    category: 'Engineering',
    location: 'Remote',
    workMode: 'remote',
    experienceLevel: 'senior',
    salaryMin: 145000,
    salaryMax: 180000,
    postedDaysAgo: 2,
    featured: true,
    description:
      'Fieldnote is a notes app, but really it is a tool for thought. We are looking for a full stack engineer who enjoys owning a problem from the database to the pixel.\n\nYou will be our fifth engineer. Expect broad scope, direct customer contact, and a calm, asynchronous team.',
    requirements: [
      '5+ years shipping full stack web products',
      'Strong TypeScript, React, and relational database skills',
      'Ability to work autonomously in an async environment',
      'An eye for product and interaction detail',
      'Excellent written communication',
    ],
    responsibilities: [
      'Build end-to-end features across our web app and API',
      'Talk to customers and turn feedback into product changes',
      'Improve performance of our editor and sync layer',
      'Write clear technical notes and keep docs current',
      'Help set engineering standards for a growing team',
    ],
  }),
  makeJob({
    id: 'j_8',
    companyId: 'c_3',
    postedBy: 'u_9',
    title: 'Customer Success Manager',
    category: 'Customer Success',
    location: 'Remote',
    workMode: 'remote',
    experienceLevel: 'mid',
    salaryMin: 85000,
    salaryMax: 110000,
    postedDaysAgo: 5,
    description:
      'Help our largest customers get real value from Fieldnote. You will run onboarding, lead quarterly reviews, and be the voice of the customer inside the product team.',
    requirements: [
      '3+ years in customer success or account management at a SaaS company',
      'Patient, structured communication',
      'Comfortable learning a technical product deeply',
      'Experience with onboarding and renewals',
    ],
    responsibilities: [
      'Onboard new teams and drive activation',
      'Run quarterly business reviews with key accounts',
      'Turn customer feedback into prioritized product notes',
      'Own renewals and expansion for your book of business',
      'Write help docs and internal playbooks',
    ],
  }),
  makeJob({
    id: 'j_9',
    companyId: 'c_4',
    postedBy: 'u_10',
    title: 'Brand Designer',
    category: 'Design',
    location: 'Los Angeles, CA',
    workMode: 'hybrid',
    experienceLevel: 'mid',
    salaryMin: 95000,
    salaryMax: 125000,
    postedDaysAgo: 1,
    featured: true,
    description:
      'Arc Studio is looking for a brand designer to work across identity, editorial, and product marketing. You will help define how our studio and our clients show up in the world, from a comprehensive identity system to a single well-set page.\n\nWe are a small studio with high standards and a wide range of projects.',
    requirements: [
      '3+ years in brand or graphic design, ideally at a studio',
      'Exceptional typography and layout skills',
      'Fluency with Figma, Adobe Suite, and print production',
      'A strong portfolio of identity and editorial work',
      'Comfort presenting work to clients',
    ],
    responsibilities: [
      'Design identities, campaigns, and editorial systems',
      'Collaborate with motion, web, and strategy teammates',
      'Present work clearly and handle feedback with grace',
      'Keep our studio’s own brand sharp',
      'Manage multiple projects without losing detail',
    ],
  }),
  makeJob({
    id: 'j_10',
    companyId: 'c_4',
    postedBy: 'u_10',
    title: 'Motion Designer',
    category: 'Creative',
    location: 'Remote',
    workMode: 'remote',
    experienceLevel: 'mid',
    jobType: 'contract',
    salaryMin: 80000,
    salaryMax: 110000,
    postedDaysAgo: 7,
    description:
      'We are looking for a motion designer for a six-month contract (with likely extension) to work on brand films, product motion, and title sequences. You will collaborate directly with our creative director and brand team.',
    requirements: [
      'Strong reel of motion work across brand and product contexts',
      'Mastery of After Effects; familiarity with Cinema 4D or Blender a plus',
      'Solid sense of timing, sound, and typography',
      'Comfortable working independently with clear check-ins',
    ],
    responsibilities: [
      'Storyboard and animate brand and product films',
      'Explore motion language for identity systems',
      'Work with sound designers and editors',
      'Deliver polished files in multiple formats',
      'Contribute ideas to the broader creative team',
    ],
  }),
  makeJob({
    id: 'j_11',
    companyId: 'c_5',
    postedBy: 'u_11',
    title: 'Data Engineer',
    category: 'Data',
    location: 'Seattle, WA',
    workMode: 'hybrid',
    experienceLevel: 'senior',
    salaryMin: 140000,
    salaryMax: 175000,
    postedDaysAgo: 3,
    description:
      'Polar’s customers depend on data that arrives on time and means what it says. As a data engineer, you will own the pipelines that feed our analytics products: ingestion, modeling, tests, and documentation.\n\nOur stack is Python, dbt, Snowflake, and a healthy amount of boring reliability work.',
    requirements: [
      '4+ years in data engineering or a closely related role',
      'Strong SQL and dimensional modeling skills',
      'Production experience with Python and dbt',
      'Comfort designing tests and monitoring for pipelines',
      'Good judgment about when a pipeline should fail loudly',
    ],
    responsibilities: [
      'Build and maintain batch and streaming pipelines',
      'Model warehouse data for analytics and product use',
      'Own data quality tests and incident response',
      'Partner with analysts on metric definitions',
      'Document datasets so others can trust them',
    ],
  }),
  makeJob({
    id: 'j_12',
    companyId: 'c_5',
    postedBy: 'u_11',
    title: 'Analytics Lead',
    category: 'Data',
    location: 'Seattle, WA',
    workMode: 'hybrid',
    experienceLevel: 'lead',
    salaryMin: 160000,
    salaryMax: 200000,
    postedDaysAgo: 4,
    featured: true,
    description:
      'Lead a small team of analysts who are embedded with product and go-to-market teams. You will set the bar for how Polar answers questions: rigorous, well-documented, and grounded in the decisions the answers inform.',
    requirements: [
      '6+ years in analytics, with 2+ leading people',
      'Expert SQL and strong statistical judgment',
      'Experience with experimentation and causal analysis',
      'Track record of influencing product decisions',
      'Clear, persuasive communication',
    ],
    responsibilities: [
      'Lead and grow a team of three analysts',
      'Own company-level metrics and definitions',
      'Design and interpret experiments',
      'Build self-serve tools that reduce repeated questions',
      'Present insight to leadership and customers',
    ],
  }),
  makeJob({
    id: 'j_13',
    companyId: 'c_6',
    postedBy: 'u_12',
    title: 'Clinical Product Manager',
    category: 'Product',
    location: 'Boston, MA',
    workMode: 'hybrid',
    experienceLevel: 'senior',
    salaryMin: 135000,
    salaryMax: 165000,
    postedDaysAgo: 6,
    description:
      'Cobalt Health is hiring a clinical product manager to work at the intersection of care delivery and software. You will spend time in clinics, translate workflows into requirements, and lead products that reduce administrative burden on clinicians.\n\nClinical background is welcome but not required; deep curiosity about healthcare workflows is essential.',
    requirements: [
      '4+ years of product management, ideally in healthcare',
      'Experience conducting field research in operational settings',
      'Understanding of EHR workflows or clinical operations',
      'Ability to handle regulated, high-stakes decisions with care',
      'Strong collaboration with design and engineering',
    ],
    responsibilities: [
      'Observe clinical workflows and identify real pain',
      'Own a product area from discovery through adoption',
      'Work with compliance and clinical stakeholders',
      'Define success metrics tied to clinician time saved',
      'Support go-to-market and customer rollout',
    ],
  }),
  makeJob({
    id: 'j_14',
    companyId: 'c_6',
    postedBy: 'u_12',
    title: 'Security Engineer',
    category: 'Engineering',
    location: 'Boston, MA',
    workMode: 'remote',
    experienceLevel: 'senior',
    salaryMin: 150000,
    salaryMax: 190000,
    postedDaysAgo: 2,
    description:
      'Protect the systems that clinics rely on. As a security engineer at Cobalt, you will work across application security, cloud infrastructure, and compliance evidence. This is a hands-on role on a small team with executive support.',
    requirements: [
      '4+ years in security engineering, ideally in a regulated environment',
      'Experience securing cloud infrastructure (AWS) and CI/CD',
      'Knowledge of HIPAA, SOC 2, or similar frameworks',
      'Practical application security skills: threat modeling, code review',
      'Ability to explain risk clearly to non-specialists',
    ],
    responsibilities: [
      'Lead application security reviews and threat models',
      'Harden cloud infrastructure and developer workflows',
      'Run vulnerability management and incident response',
      'Partner with engineering on secure-by-default patterns',
      'Maintain evidence for audits without drowning the team',
    ],
  }),
  makeJob({
    id: 'j_15',
    companyId: 'c_7',
    postedBy: 'u_13',
    title: 'Climate Data Scientist',
    category: 'Data',
    location: 'Portland, OR',
    workMode: 'hybrid',
    experienceLevel: 'mid',
    salaryMin: 120000,
    salaryMax: 150000,
    postedDaysAgo: 1,
    featured: true,
    description:
      'Tidepool turns environmental measurements into decisions utilities can act on. We need a data scientist who can work with messy field data, build defensible models, and explain uncertainty to people who are not statisticians.\n\nThis role is for someone who likes both the notebook and the conversation.',
    requirements: [
      '3+ years applied data science with real-world datasets',
      'Strong Python, statistics, and geospatial comfort',
      'Experience communicating uncertainty to decision-makers',
      'Curiosity about water, energy, or climate systems',
    ],
    responsibilities: [
      'Analyze sensor and satellite data for water and energy trends',
      'Build and validate forecasting and anomaly models',
      'Partner with municipalities on interpretation',
      'Publish clear methodology notes',
      'Improve our data quality feedback loops',
    ],
  }),
  makeJob({
    id: 'j_16',
    companyId: 'c_7',
    postedBy: 'u_13',
    title: 'Operations Manager',
    category: 'Operations',
    location: 'Portland, OR',
    workMode: 'onsite',
    experienceLevel: 'mid',
    salaryMin: 95000,
    salaryMax: 120000,
    postedDaysAgo: 9,
    description:
      'Coordinate the field operations that keep Tidepool’s measurements flowing: scheduling, vendors, equipment, and the small team that does the work. You will build systems that stay calm when the weather does not.',
    requirements: [
      '3+ years in operations, logistics, or field services',
      'Excellent process design and documentation skills',
      'Comfortable with spreadsheets, scheduling tools, and ambiguity',
      'A calm, practical approach to problems',
    ],
    responsibilities: [
      'Own field scheduling and deployment logistics',
      'Manage vendors, equipment, and budgets',
      'Build playbooks for recurring and emergency work',
      'Support the field team with clear communication',
      'Report operational metrics to leadership',
    ],
  }),
  makeJob({
    id: 'j_17',
    companyId: 'c_8',
    postedBy: 'u_14',
    title: 'Staff Software Engineer',
    category: 'Engineering',
    location: 'Chicago, IL',
    workMode: 'remote',
    experienceLevel: 'lead',
    salaryMin: 175000,
    salaryMax: 220000,
    postedDaysAgo: 2,
    description:
      'Paperplane moves freight with software. We are looking for a staff engineer to lead the design of our real-time shipment platform, working across dispatch, pricing, and tracking.\n\nYou will be a technical leader without people-management duties, close to the code and trusted to shape architecture.',
    requirements: [
      '8+ years building distributed production systems',
      'Deep experience with event-driven architecture and PostgreSQL',
      'Strong judgment about complexity and operational cost',
      'Ability to mentor without formal authority',
      'Experience in logistics or marketplace systems is a plus',
    ],
    responsibilities: [
      'Lead architecture for shipment and dispatch services',
      'Write code on the hardest parts of the system',
      'Set standards for reliability, observability, and reviews',
      'Mentor engineers across teams',
      'Partner with operations on real-world constraints',
    ],
  }),
  makeJob({
    id: 'j_18',
    companyId: 'c_8',
    postedBy: 'u_14',
    title: 'UX Researcher',
    category: 'Design',
    location: 'Chicago, IL',
    workMode: 'hybrid',
    experienceLevel: 'mid',
    salaryMin: 105000,
    salaryMax: 135000,
    postedDaysAgo: 5,
    description:
      'Our users are dispatchers, drivers, and warehouse leads who work in noisy, fast environments. We need a researcher who will get out there with them and bring back evidence the whole company can use.',
    requirements: [
      '3+ years of applied UX research',
      'Experience with qualitative methods and mixed-method studies',
      'Comfortable in operational or field settings',
      'Strong synthesis and storytelling skills',
    ],
    responsibilities: [
      'Plan and run studies with operations users',
      'Synthesize findings into crisp, shared artifacts',
      'Partner with designers and PMs from discovery through launch',
      'Build a lightweight research repository',
      'Advocate for users in prioritization',
    ],
  }),
  makeJob({
    id: 'j_19',
    companyId: 'c_8',
    postedBy: 'u_14',
    title: 'Logistics Coordinator',
    category: 'Operations',
    location: 'Chicago, IL',
    workMode: 'onsite',
    experienceLevel: 'entry',
    salaryMin: 55000,
    salaryMax: 70000,
    postedDaysAgo: 10,
    description:
      'Keep shipments moving. As a logistics coordinator, you will be the calm center of a busy operation: talking to carriers, solving problems in real time, and making sure customers know what is happening. Great first role in logistics or a next step for someone with a few years of experience.',
    requirements: [
      'Clear communication under pressure',
      'Comfortable with spreadsheets and scheduling tools',
      'Reliable follow-through and attention to detail',
      'High school diploma or equivalent; logistics experience a plus',
    ],
    responsibilities: [
      'Coordinate pickup and delivery schedules',
      'Resolve exceptions with carriers and customers',
      'Keep shipment records accurate',
      'Improve recurring processes as you learn them',
      'Support the operations team on busy days',
    ],
  }),
  makeJob({
    id: 'j_20',
    companyId: 'c_1',
    postedBy: 'u_1',
    title: 'Developer Advocate',
    category: 'Marketing',
    location: 'Remote (US)',
    workMode: 'remote',
    experienceLevel: 'mid',
    salaryMin: 115000,
    salaryMax: 150000,
    postedDaysAgo: 12,
    description:
      'Help developers fall in love with Monospace. You will write, speak, build demos, and turn the friction people encounter into product improvements. This is a public-facing role for someone who still likes to ship code.',
    requirements: [
      '3+ years as a developer or developer advocate',
      'Excellent writing and public speaking',
      'Comfortable building small full-stack demos',
      'Active curiosity about developer tools',
    ],
    responsibilities: [
      'Create tutorials, talks, and example projects',
      'Engage with the developer community online and in person',
      'Feed insights back to product and engineering',
      'Support launches with clear technical narratives',
      'Maintain our docs site alongside the team',
    ],
  }),
]

/* ------------------------------------------------------------------ */
/* Job ↔ skill mapping                                                 */
/* ------------------------------------------------------------------ */

const jobSkillMap: Record<string, string[]> = {
  j_1: ['Figma', 'Design Systems', 'Prototyping', 'User Research'],
  j_2: ['React', 'TypeScript', 'CSS', 'Accessibility'],
  j_3: ['Design Systems', 'Figma', 'TypeScript', 'Accessibility'],
  j_4: ['Product Strategy', 'Roadmapping', 'SQL', 'Stakeholder Management'],
  j_5: ['Go', 'PostgreSQL', 'SQL'],
  j_6: ['SQL', 'Communication'],
  j_7: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  j_8: ['Customer Success', 'Communication'],
  j_9: ['Brand Design', 'Figma', 'Communication'],
  j_10: ['Motion Design', 'Figma'],
  j_11: ['Python', 'SQL', 'dbt', 'PostgreSQL'],
  j_12: ['SQL', 'Data Visualization', 'Python', 'Stakeholder Management'],
  j_13: ['Product Strategy', 'User Research', 'Clinical Workflows'],
  j_14: ['Security', 'Kubernetes', 'Go'],
  j_15: ['Python', 'Data Visualization', 'SQL'],
  j_16: ['Operations', 'Communication'],
  j_17: ['Go', 'PostgreSQL', 'Kubernetes', 'TypeScript'],
  j_18: ['User Research', 'Communication', 'Prototyping'],
  j_19: ['Operations', 'Communication'],
  j_20: ['TypeScript', 'React', 'Communication', 'Marketing' as string].filter((s) =>
    skillNames.includes(s),
  ),
}

export const jobSkills: JobSkill[] = Object.entries(jobSkillMap).flatMap(([jobId, names]) =>
  names.map((name) => ({ jobId, skillId: skillId(name) })),
)

export function skillsForJob(jobId: string): string[] {
  return jobSkills
    .filter((js) => js.jobId === jobId)
    .map((js) => skills.find((s) => s.id === js.skillId)?.name ?? '')
    .filter(Boolean)
}

/* ------------------------------------------------------------------ */
/* Applications                                                        */
/* ------------------------------------------------------------------ */

function application(
  id: string,
  jobId: string,
  applicantId: string,
  status: ApplicationStatus,
  createdDaysAgo: number,
  coverLetter = '',
): Application {
  return {
    id,
    jobId,
    applicantId,
    coverLetter,
    resumeUrl: 'resume.pdf',
    status,
    createdAt: daysAgo(createdDaysAgo, 2),
    updatedAt: daysAgo(Math.max(0, createdDaysAgo - 1)),
  }
}

export const applications: Application[] = [
  // Maya's own applications
  application('a_1', 'j_1', 'u_3', 'interview', 4, 'I have spent the last four years building design systems for developer tools, and Monospace is the rare product I use and admire. I would love to bring that perspective to the editor redesign.'),
  application('a_9', 'j_4', 'u_3', 'applied', 2, 'Payments and treasury are where design gets honest. I would love to help Lumen make complicated money flows feel simple.'),
  application('a_10', 'j_7', 'u_3', 'rejected', 9, 'I have partnered closely with full-stack teams throughout my design career and would bring a strong product eye to this role.'),
  // Monospace pipeline
  application('a_2', 'j_2', 'u_4', 'screening', 2),
  application('a_3', 'j_1', 'u_5', 'applied', 1),
  application('a_4', 'j_1', 'u_6', 'offer', 6),
  application('a_5', 'j_3', 'u_7', 'screening', 3),
  application('a_6', 'j_2', 'u_5', 'applied', 1),
  application('a_7', 'j_20', 'u_8', 'rejected', 8),
  application('a_8', 'j_1', 'u_7', 'hired', 12),
  application('a_11', 'j_1', 'u_8', 'applied', 1),
  application('a_12', 'j_1', 'u_4', 'screening', 3),
  application('a_13', 'j_2', 'u_6', 'interview', 5),
  application('a_14', 'j_2', 'u_7', 'applied', 2),
  application('a_15', 'j_3', 'u_6', 'applied', 4),
  application('a_16', 'j_20', 'u_5', 'screening', 6),
  // Other companies
  application('a_17', 'j_4', 'u_5', 'screening', 3),
  application('a_18', 'j_4', 'u_8', 'interview', 5),
  application('a_19', 'j_7', 'u_4', 'offer', 8),
  application('a_20', 'j_5', 'u_6', 'applied', 2),
  application('a_21', 'j_9', 'u_5', 'applied', 1),
  application('a_22', 'j_11', 'u_8', 'screening', 4),
  application('a_23', 'j_13', 'u_7', 'applied', 3),
  application('a_24', 'j_17', 'u_4', 'interview', 6),
]

/* ------------------------------------------------------------------ */
/* Saved jobs                                                          */
/* ------------------------------------------------------------------ */

export const savedJobs: SavedJob[] = [
  { id: 'sj_1', userId: 'u_3', jobId: 'j_2', createdAt: daysAgo(1) },
  { id: 'sj_2', userId: 'u_3', jobId: 'j_12', createdAt: daysAgo(2) },
  { id: 'sj_3', userId: 'u_3', jobId: 'j_15', createdAt: daysAgo(4) },
]

/* ------------------------------------------------------------------ */
/* Interviews                                                          */
/* ------------------------------------------------------------------ */

export const interviews: Interview[] = [
  {
    id: 'iv_1',
    applicationId: 'a_1',
    scheduledAt: daysAhead(3, 11),
    location: 'Google Meet · 45 min',
    notes: 'Portfolio review with the design team. Bring one case study end to end.',
    status: 'scheduled',
  },
  {
    id: 'iv_2',
    applicationId: 'a_4',
    scheduledAt: daysAhead(1, 14),
    location: 'Onsite · Monospace HQ',
    notes: 'Final panel: product sense, collaboration, and a systems exercise.',
    status: 'scheduled',
  },
]

/* ------------------------------------------------------------------ */
/* Notifications                                                       */
/* ------------------------------------------------------------------ */

export const notifications: Notification[] = [
  {
    id: 'n_1',
    userId: 'u_3',
    type: 'interview',
    title: 'Interview scheduled with Monospace',
    body: 'Your portfolio review is booked for Friday at 11:00 AM.',
    read: false,
    createdAt: daysAgo(0, 3),
  },
  {
    id: 'n_2',
    userId: 'u_3',
    type: 'application',
    title: 'Lumen received your application',
    body: 'Your application for Product Manager, Treasury is being reviewed.',
    read: false,
    createdAt: daysAgo(2),
  },
  {
    id: 'n_3',
    userId: 'u_3',
    type: 'application',
    title: 'Application update from Fieldnote',
    body: 'Fieldnote has moved forward with other candidates for Full Stack Engineer.',
    read: true,
    createdAt: daysAgo(7),
  },
  {
    id: 'n_4',
    userId: 'u_3',
    type: 'saved_search',
    title: '6 new roles match your saved search',
    body: 'Senior product design · Remote or San Francisco.',
    read: true,
    createdAt: daysAgo(3),
  },
]
