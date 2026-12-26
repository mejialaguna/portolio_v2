const about = {
  name: 'Jose L. Mejia',
  role: 'Front-End Engineer',
  location: 'Ridgefield Park, NJ',
  intro:
    'I use React and TypeScript to make news more accessible at The Philadelphia Inquirer. ' +
    'I also build Agentic AI development workflow.',
  social: {
    linkedin: 'https://www.linkedin.com/in/jose-mejia-react-ai/',
    github: 'https://github.com/mejialaguna',
  },
};

const helpCenter = {
  name: 'AI Help Center',
  art: 'help',
  description:
    'Ask a question about a web page or pasted text. Each answer links back to the paragraph that supports it.',
  stack: [
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Claude API',
    'Jev (TypeSafe AI)',
    'LLM evals',
    'PostgreSQL',
    'Drizzle ORM',
    'Zod',
    'Cloudflare Turnstile',
    'Jest',
    'React Testing Library',
    'GitHub Actions',
  ],
  sourceCode: 'https://github.com/mejialaguna/ai-help-center',
  livePreview: 'https://ai-help-center-pi.vercel.app/',
};

type PortfolioProject = {
  name: string;
  description: string;
  stack: string[];
  sourceCode: string;
  livePreview?: string;
  art?: string;
};

const projects: PortfolioProject[] = [
  {
    name: 'Cripto Tracker',
    art: 'crypto',
    description:
      'Follow live crypto prices, ask an AI agent about the market and news, and see how often forecasts are right.',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Claude API',
      'LangChain',
      'LangGraph',
      'Voyage AI',
      'RAG',
      'pgvector',
      'PostgreSQL',
      'Drizzle ORM',
      'Jest',
    ],
    sourceCode: 'https://github.com/mejialaguna/cripto-tracker',
    livePreview: 'https://cripto-tracker-pi.vercel.app/',
  },
  {
    name: 'Market & Story',
    art: 'market',
    description:
      'Shop curated products, read related stories, and ask an AI assistant to find items or add them to the cart.',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'pgvector',
      'Prisma',
      'OpenAI',
      'Vercel AI SDK',
      'NextAuth',
    ],
    sourceCode: 'https://github.com/mejialaguna/market_and_story',
    livePreview: 'https://market-and-story.vercel.app/',
  },
  helpCenter,
  {
    name: 'PetCare',
    description:
      'Pet daycare teams can manage profiles, track stays, and keep care details in one place.',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'LangChain',
      'OpenAI',
      'PostgreSQL',
      'Prisma',
      'NextAuth',
      'Stripe',
      'Radix UI',
      'React Hook Form',
      'Zod',
      'Docker',
    ],
    sourceCode: 'https://github.com/mejialaguna/pet_shop',
    livePreview: 'https://pet-shop-day-care.vercel.app/',
  },
  {
    name: 'AI Content Generator',
    description:
      'Set the tone and watch a blog post, product description, or social caption appear as it’s written.',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'OpenAI',
      'PostgreSQL',
      'Prisma',
      'NextAuth',
      'Radix UI',
      'React Hook Form',
      'Zod',
      'Docker',
    ],
    sourceCode: 'https://github.com/mejialaguna/content_creator',
    livePreview: 'https://content-creator-green.vercel.app/',
  },
  {
    name: 'Shop with Me',
    description:
      'Browse a storefront, manage a cart, pay with PayPal, and track orders.',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'PostgreSQL',
      'Prisma',
      'NextAuth',
      'PayPal',
      'Cloudinary',
      'React Hook Form',
      'Zod',
      'Framer Motion',
      'Docker',
    ],
    sourceCode: 'https://github.com/mejialaguna/shopWithMe',
    livePreview: 'https://shop-with-me-self.vercel.app/',
  },
  {
    name: 'Journey Diary',
    description: 'Keep a private journal with dated entries and photos.',
    stack: [
      'React',
      'JavaScript',
      'Redux Toolkit',
      'React Router',
      'Material UI',
      'Firebase Auth',
      'Firestore',
      'Cloudinary',
      'Vite',
    ],
    sourceCode: 'https://github.com/mejialaguna/Journal_Diary',
    livePreview: 'https://journal-diary-nine.vercel.app/',
  },
  {
    name: 'Portfolio',
    description:
      'The site you’re browsing, with original pixel art and a printable résumé.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'React Hook Form',
      'Zod',
      'Resend',
    ],
    sourceCode: 'https://github.com/mejialaguna/portolio_v2',
    livePreview: '/#top',
  },
];

const experience = [
  {
    company: 'The Philadelphia Inquirer',
    role: 'Frontend Developer',
    dates: 'May 2023 – Present',
    description:
      'I build React components for the newsroom and lead accessibility and SEO improvements. ' +
      'Fixing defects in our design system reduced production downtime by 15%.',
  },
  {
    company: 'Johnson & Johnson',
    role: 'Full Stack Developer',
    dates: 'Sep 2022 – Apr 2023',
    description:
      'Built reusable React components and connected them to SAP for a global recruiting platform. ' +
      'User engagement rose 15%.',
  },
  {
    company: 'CVS Health',
    role: 'Frontend Developer',
    dates: 'Apr 2022 – Sep 2022',
    description:
      'Migrated a legacy application to Next.js and TypeScript, cutting development time by 20%. ' +
      'Added accessibility features and expanded unit and end-to-end tests.',
  },
  {
    company: 'Parras Inc.',
    role: 'Full Stack Developer',
    dates: 'Aug 2020 – Apr 2022',
    description:
      'Led full-stack development with React. A reusable component library cut development time by 25%.',
  },
];

const skills = [
  {
    name: 'Front end',
    tools: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Redux',
      'HTML',
      'CSS',
      'Sass',
      'Tailwind CSS',
      'Material UI',
    ],
  },
  {
    name: 'Back end & data',
    tools: [
      'Node.js',
      'Express',
      'REST APIs',
      'GraphQL',
      'PostgreSQL',
      'MongoDB',
      'Prisma',
    ],
  },
  {
    name: 'AI engineering',
    tools: [
      'Claude Code',
      'OpenAI Codex',
      'MCP',
      'Context engineering',
      'Prompt engineering',
      'Agent orchestration',
    ],
  },
  {
    name: 'Web quality',
    tools: [
      'Design systems',
      'WCAG accessibility',
      'SEO',
      'Core Web Vitals',
      'Jest',
      'Unit testing',
      'End-to-end testing',
    ],
  },
  {
    name: 'Delivery & collaboration',
    tools: [
      'Git',
      'CI/CD',
      'Jenkins',
      'CircleCI',
      'Docker',
      'AWS',
      'Figma',
      'Jira',
      'Confluence',
      'Postman',
      'Agile / Scrum',
    ],
  },
];

const tooling =
  'I built a system that gives coding agents context across 14 areas of a React codebase. ' +
  'I also wrote 13+ hooks to protect sensitive files, format edits, and check code before a push. ' +
  'For larger changes, I compare independent plans from Claude Code and OpenAI Codex before implementation.';

export { about, projects, helpCenter, experience, skills, tooling };
