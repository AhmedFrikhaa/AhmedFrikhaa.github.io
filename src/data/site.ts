// All the words on the site live here. Keep them short and plain.
export const site = {
  name: 'Ahmed Frikha',
  title: 'Ahmed Frikha, software engineer',
  description: 'Software, built end to end. Software engineer in Barcelona.',
  email: 'ahmedfrikha59@gmail.com',
  cv: '/Ahmed_Frikha_CV.pdf', // The version without a phone number. Set to '' to hide the CV links.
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
      ['Identity and fraud', 'New features for identity checks, fraud detection and transaction monitoring.'],
      ['Client SDKs', 'Contributions to the kits that put identity checks inside customers’ own apps.'],
      ['CI/CD', 'Automated pipelines for several repositories.'],
    ],
    study: {
      title: 'The admin platform',
      sub: 'A new internal tool, built by one engineer from start to finish.',
      parts: [
        ['The need', 'Replace the old admin tool with one place to manage clients, control access and keep an eye on the platform.'],
        ['The approach', 'Every exchange with the backend follows a typed contract, so wrong data is caught early instead of reaching the screen.'],
        ['The result', 'The old tool is gone. Clients, permissions and system health sit together, and people see only what their role allows.'],
      ],
    },
    flow: {
      title: 'From code to release',
      sub: 'The path of one change, simplified.',
      button: 'Follow a change',
      again: 'Follow another',
      end: 'Released',
      steps: [
        ['code', 'Change', 'Every change starts as a pull request.'],
        ['checks', 'Checks', 'Style, types and tests run on their own.'],
        ['build', 'Build', 'The app has to build before anyone merges it.'],
        ['staging', 'Staging', 'Two test environments come before the real one.'],
        ['live', 'Release', 'It goes live, and the team gets the release notes.'],
      ],
    },
    stack: 'React, Next.js, Astro, TypeScript',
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
    study: null,
    flow: {
      title: 'How it works',
      sub: 'The path of one delivery, simplified.',
      button: 'Follow a delivery',
      again: 'Follow another',
      end: 'Delivered and invoiced',
      steps: [
        ['parcel', 'Request', 'A pharmacy enters the address and the parcel.'],
        ['quotes', 'Quotes', 'Couriers are priced side by side.'],
        ['booked', 'Booking', 'The chosen courier gets the order.'],
        ['tracking', 'Tracking', 'Every courier reports differently. The pharmacy sees one status.'],
        ['invoice', 'Invoice', 'Deliveries are billed monthly and paid online.'],
      ],
    },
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
