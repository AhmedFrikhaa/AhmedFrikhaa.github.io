// All the words on the site live here. Keep them short and plain.
export const site = {
  name: 'Ahmed Frikha',
  title: 'Ahmed Frikha, software engineer',
  description: 'Software, built end to end. Software engineer in Barcelona.',
  email: 'ahmedfrikha59@gmail.com',
  cv: '', // Put the PDF in public/ and its path here (e.g. '/Ahmed_Frikha_CV.pdf') to show the CV links.
  github: 'https://github.com/AhmedFrikhaa',
  linkedin: 'https://www.linkedin.com/in/ahmed-frikha-0461ba210/',
};

export const work = [
  {
    slug: 'surt-ai',
    demo: 'check',
    name: 'Surt AI',
    role: 'Front-end engineer',
    dates: 'Mar to Dec 2026',
    short: 'Checking that people are who they say they are.',
    intro: 'Online businesses need to know who is on the other side of the screen. Surt AI checks.',
    numbers: [['1M+', 'identity checks a month'], ['6', 'countries with clients']],
    points: [
      ['Admin platform', 'A new internal tool for managing clients, users and activity. One engineer, start to finish.'],
      ['Identity and fraud', 'New features for identity checks, fraud detection and transaction monitoring.'],
      ['Client SDKs', 'Contributions to the kits that put identity checks inside customers’ own apps.'],
      ['CI/CD', 'Automated pipelines for several repositories.'],
    ],
    stack: 'React, Astro, TypeScript',
  },
  {
    slug: 'meds-on-wheels',
    demo: 'compare',
    name: 'Meds On Wheels',
    role: 'Full stack developer, contract',
    dates: 'Jun 2024 to now',
    short: 'Getting prescriptions from the pharmacy to the door.',
    intro: 'A pharmacy in Canada has a prescription ready. Meds On Wheels gets it delivered.',
    numbers: [['600+', 'pharmacies'], ['200,000+', 'deliveries']],
    points: [
      ['Two platforms', 'One for pharmacies, one for the team behind them. Both rebuilt on a new stack.'],
      ['Couriers', 'Canada Post, Purolator, Uber and in‑house drivers, all connected.'],
      ['Serverless backend', 'Quotes, bookings and tracking, running as small Python functions on AWS.'],
      ['Announcements', 'Messages from admins to pharmacies, with read receipts.'],
      ['Payments', 'Payments through Authorize.net, invoices through QuickBooks.'],
      ['Partners', 'Other applications plug in through the API.'],
    ],
    stack: 'React, TypeScript, Python, AWS Lambda, Node.js, Electron',
  },
] as const;

export const agents = {
  title: 'Agents build. People decide.',
  text: 'Several coding agents work in parallel, each on one small task. A person approves the plan, then the result.',
  note: 'A team workflow, simplified. Try it.',
  steps: [
    ['Context', 'Read the ticket and the real code'],
    ['Plan', 'Split the work into small tasks'],
    ['Build', 'Three agents, tests first'],
    ['Review', 'A fresh agent looks for problems'],
    ['Learn', 'Lessons become reusable skills'],
  ],
};

export const earlier = {
  title: 'Before that',
  text: 'Three internships. All three led to more work.',
  jobs: [
    { art: 'flights', name: 'Metis Digital', label: 'End-of-studies project', dates: '2025', text: 'Turkish Airlines, Emirates and Transavia in one booking flow for travel agents.', stack: 'Vue, Express' },
    { art: 'chat', name: 'Mindbay', label: 'First AI job', dates: '2024', text: 'The chat interface of a mental health assistant, powered by an LLM.', stack: 'Next.js, Python' },
    { art: 'booking', name: 'Carnet', label: 'First professional project', dates: '2023 to 2024', text: 'A support dashboard and a booking site for car mechanics.', stack: 'React, TypeScript' },
  ],
};

export const facts = [
  ['Mostly', 'TypeScript, React, Python, Node.js, PostgreSQL'],
  ['Also', 'AWS Lambda, Express, NestJS, Next.js, Astro, Vue, Angular, Electron, MySQL, MongoDB'],
  ['Studied', 'Software engineering at INSAT, Tunis'],
  ['Speaks', 'Arabic, English, French, some Spanish'],
];
