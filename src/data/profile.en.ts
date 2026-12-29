// English version of profile.ts. Keep the same exports and shapes; only the wording differs.
import type { Job, AboutSection } from './profile';
import { profile as zh } from './profile';

export const profile = {
  ...zh,
  title: 'AI Agent Manager｜Product Manager',
  tagline: "I hand the work to AI agents. Direction and final decisions stay with me.",
  subline: '6 years in software products, with a UX background. Now leading three AI agents to run my own product, Woohop.',
  location: 'Open to remote work',
  proofs: [
    { ability: 'Leading AI agents', value: 3, suffix: '', unit: 'agents', desc: 'For development, social and analytics, with 40+ work reports in two months', href: '/work/web100/', cta: 'See how' },
    { ability: 'From zero to real users', value: 25, suffix: 'k+', unit: 'users', desc: 'On Woohop in total, 10k+ active each month (as of Dec 2026)', href: '/work/web100/', cta: 'Read case' },
    { ability: 'Owning product results', value: 500, suffix: '+', unit: 'clients', desc: 'E-commerce clients on BIRSE, with US$30K+ in annual recurring revenue', href: '/work/birse/', cta: 'Read case' },
    { ability: 'Shipping a redesign fast', value: 2, suffix: '', unit: 'months', desc: 'To redesign a warehouse system that took a year to build', href: '/work/wms/', cta: 'Read case' },
  ],
};

export const experience: Job[] = [
  {
    period: '2026/6 — Present',
    title: 'Product Owner (Woohop, leading three AI agents)',
    company: 'Freelance',
    meta: 'Remote',
    summary: 'Running my own product, Woohop, with three AI agents: from product planning and design to development and growth. Also taking on UI/UX design projects.',
    projects: [
      {
        name: 'Side project: Woohop icebreaker toolkit',
        work: 'web100',
        points: [
          'Lead three AI agents, one each for development, social and analytics: we agree what needs my OK, they report back, and direction and final decisions are mine',
          'Plan weekly work, milestones and checkpoints in Notion, with a goal and an actual result for every item; the agents report there too',
          'Product planning: set growth goals broken into quarterly checkpoints, plan work weekly and use data at each checkpoint to decide what comes next',
          'Design & development: built multiplayer room games with Claude Code that players join by scanning a QR code, in 8 languages; redesigned the game collection into a toolkit for group leaders',
          'Data & growth: connected GA4 to generate weekly reports tracking hosts, search traffic and social referrals; 25k+ total users and 10k+ monthly active users (as of Dec 2026)',
          'Social media: built a scheduling tool for Threads, track referrals with UTM links and adjust posting frequency based on data',
        ],
      },
    ],
  },
  {
    period: '2023/3 — 2026/6',
    duration: '3 yrs 4 mos',
    title: 'UX Designer',
    company: 'BigGo',
    meta: 'Software',
    summary: 'Owned flows, specs and UI for B2B and B2C products. Specs lived in Figma, and engineers built and tested against them.',
    projects: [
      {
        name: 'BigGo Finance: AI financial news platform',
        work: 'biggo-finance',
        points: [
          'Planned the home page, trending and recommended news, plus likes, saves and the saved page on every article',
          'Designed Ask AI, scheduled alerts, usage billing and the pricing page, guiding users from the free plan to paid',
        ],
      },
      {
        name: 'BIRSE: Shopify visual search app (lead)',
        work: 'birse',
        points: [
          'Proposed and secured the official Built for Shopify certification, reworking the product to meet the requirements',
          'Designed image search for fashion and furniture stores, so shoppers find what they want faster',
          'Later owned the product end to end, including back-office settings and customer issues',
          '500+ e-commerce clients and US$30K+ in annual recurring revenue',
        ],
      },
      {
        name: 'BigGo PMS: price monitoring system',
        work: 'pms',
        points: [
          'Designed data charts and enterprise features that save brands hours of manual price checks',
          'Adopted by enterprise clients including LG, Carrefour Taiwan, Chunghwa Post and Quaker',
        ],
      },
      {
        name: 'OAPhub: AI tools platform',
        work: 'oaphub',
        points: ['Competitor research showed "too much clutter" was the main problem, so I restructured the whole platform'],
      },
      {
        name: 'Dive: open-source AI desktop app',
        work: 'dive',
        points: ['Reviewed user flows and helped align Dive and OAPhub on one design system'],
      },
    ],
    tags: ['Figma', 'SaaS', 'Competitor analysis', 'AI'],
  },
  {
    period: '2022/9 — 2023/2',
    duration: '6 mos',
    title: 'UI/UX Designer',
    company: 'Rong Shin Automation Technology (ROSATI)',
    meta: 'Industrial automation',
    summary: 'Led the redesign of a warehouse management system, and designed the brand logo and social media visuals.',
    projects: [
      {
        name: 'WMS redesign',
        work: 'wms',
        points: [
          'Redesigned a system that had been in development for a year, in just 2 months, now usable on desktop and mobile',
          'Built a design system and component library from scratch, speeding up later updates',
        ],
      },
      { name: 'Brand visuals', points: ['Designed the ROSATI brand logo', 'Designed seasonal social media visuals for the company, such as the 2023 Lunar New Year greetings'] },
    ],
  },
  {
    period: '2020/8 — 2022/5',
    duration: '1 yr 10 mos',
    title: 'UI/UX Designer',
    company: 'AI Art',
    meta: 'Software · fully remote',
    summary: 'Fully remote; built most projects from scratch on my own.',
    projects: [
      {
        name: 'AI Hedge.finance: crypto investment platform',
        work: 'aihedge-dapp',
        points: [
          'Designed the web and mobile apps solo, from flows and prototypes to the design system',
          'Turned complex steps like trading and wallet connection into flows beginners can complete',
        ],
      },
      {
        name: 'AI Hedge: website and brand',
        work: 'aihedge-brand',
        points: ['Designed the official website and brand identity, and produced product videos'],
      },
    ],
  },
  {
    period: '2019/8 — 2020/4',
    duration: '9 mos',
    title: 'Product Designer',
    company: '1300 Porcelain',
    meta: 'Premium porcelain brand',
    summary: 'Physical product design and large-scale art installations.',
    projects: [
      { name: 'Art installations', points: ['Coordinated between designers, manufacturers and the on-site team'] },
      { name: 'Product design', points: ['Designed products in 3D and validated details with 3D printing'] },
    ],
  },
];

export const education = [
  { school: 'National Cheng Kung University', dept: 'M.S. in Industrial Design (in-service program, in progress)', period: '2026/9 — 2028/6' },
  { school: 'National Taipei University of Technology', dept: 'B.S. in Industrial Design, Product Design', period: '2015/9 — 2019/6' },
  { school: 'Kaohsiung Commercial High School', dept: 'Advertising Design', period: '2012/9 — 2015/6' },
];

export const skills = [
  {
    name: 'AI agent management',
    desc: 'I set what each agent does, what needs my OK first, and have them report back. When something goes wrong, I make the rules clearer.',
    tags: ['Roles', 'Permissions', 'Review', 'Reporting'],
  },
  {
    name: 'Building with AI',
    desc: 'I work out the rules with AI, write a spec, have Claude Code build it, then test and sign off myself. I also use NotebookLM and Gemini for research.',
    tags: ['Claude Code', 'MCP', 'Gemini', 'NotebookLM'],
  },
  {
    name: 'Product planning',
    desc: 'Interviews, competitor research, user flows and specs. I turn fuzzy ideas into documents engineers can build from.',
    tags: ['Competitor analysis', 'Specs', 'User testing'],
  },
  {
    name: 'Data & SEO',
    desc: 'GA4 for user behaviour, Search Console for rankings and multilingual pages.',
    tags: ['GA4', 'Search Console', 'SEO'],
  },
  {
    name: 'Collaboration',
    desc: 'Tracking requests in GitHub Issues, milestones and weekly progress in Notion; comfortable with Scrum, and have used Jira.',
    tags: ['Notion', 'GitHub', 'Scrum', 'Jira'],
  },
  {
    name: 'Technical know-how',
    desc: 'I write HTML and CSS, deploy sites myself, and can talk implementation with engineers.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Git'],
  },
  {
    name: 'UI/UX design',
    desc: 'From wireframes and prototypes to design systems, with a focus on B2B tools, e-commerce and fintech.',
    tags: ['Figma', 'Prototype', 'Design System'],
  },
];

export const awards = [
  { year: '2022', name: 'THE F2E 4th Hackathon (team)', result: 'Two projects shortlisted' },
  { year: '2019', name: 'Home Appliance Design Competition', result: 'Honorable Mention' },
  { year: '2019', name: 'Taipei Tech Industrial Design Week', result: 'Bronze Award (sponsored by Tsann Kuen)' },
  { year: '2018', name: '6th Ergonomic Design for Seniors', result: '2nd Place' },
  { year: '2018', name: 'Lexus Workshop, Taipei', result: 'Best Creative Design Award' },
  { year: '2016', name: 'NYHI Ocean Protection T-shirt Design Contest', result: 'Honorable Mention' },
  { year: '2016', name: 'Health Tech App Innovation Competition', result: '3rd Place; 2nd Place for Dashboard Design' },
];

export const about: AboutSection[] = [
  {
    heading: 'About me',
    body: [
      "I'm Pin Wen Zhang (Wen), a product manager with a UX background and 6 years of experience in software products across B2B SaaS, e-commerce, AI, fintech and industrial equipment. I work out priorities from customer problems, write product specs, and ship with engineering, marketing and business teams.",
      "Now I lead three AI agents, for development, social and analytics, to run my own product, Woohop. Leading AI is a lot like building a product: be clear about what to do and what not to do, then look at the results and adjust. I want to bring that way of working into a team, as the person who manages its AI agents.",
    ],
  },
  {
    heading: 'Products I have built',
    body: [
      "At BigGo I led BIRSE, a Shopify app: I initiated and secured its official Built for Shopify certification, and it grew to 500+ e-commerce clients. My own product, Woohop, I planned, built and run alone from zero, reaching 25k+ total users (as of Dec 2026). I also designed a price monitoring system adopted by LG and Carrefour Taiwan, and redesigned a warehouse system that took a year to build in just 2 months.",
    ],
  },
  {
    heading: 'How I work',
    points: [
      { title: 'Agree what AI can and cannot do', text: "Nothing ships or gets published without my OK. If there's no number, it says so instead of making one up." },
      { title: 'Find the real problem first', text: 'I pin down who we are building for and what needs solving, then decide with the team what to build and what to leave out.' },
      { title: 'Specs engineers can build from', text: 'Flows, rules and components are clearly documented to cut back-and-forth. I know front-end too, so I can talk implementation directly with engineers.' },
      { title: 'Prototype before committing', text: 'I build quick prototypes with Figma and Claude Code to check the direction before the team invests development time.' },
      { title: 'Adjust with data after launch', text: 'I track results in GA4 and Search Console, choose the right metrics, and use them to decide what comes next.' },
      { title: 'Comfortable working remotely', text: 'Nearly two years of fully remote experience, collaborating in Figma and GitHub with regular updates.' },
    ],
  },
];

export const method = [
  { step: 'Split the work', desc: 'Agree what each agent owns, and what it must not do' },
  { step: 'Set the goal', desc: 'Write the goal first, and when to look at the results' },
  { step: 'Review it myself', desc: 'Nothing ships or gets published until I have seen it' },
  { step: 'Fix the rules', desc: 'When something goes wrong, find out why and change the rule' },
];

export const services = [
  {
    name: 'UI/UX design',
    desc: 'Interfaces for websites, apps, admin panels and dashboards, with clickable prototypes.',
    tags: ['B2B tools', 'Admin panels', 'E-commerce'],
  },
  {
    name: 'AI-assisted websites',
    desc: 'From spec to launch with Claude Code, delivering a working website fast.',
    tags: ['Campaign sites', 'MVPs'],
  },
  {
    name: 'Design systems',
    desc: 'A consistent visual language and component library that makes future updates faster.',
    tags: ['Redesigns', 'Component libraries'],
  },
  {
    name: 'Product planning & specs',
    desc: 'Turn your idea into clear flows and specs that engineers can build from.',
    tags: ['New products', 'Requirements', 'Specs'],
  },
];

export const process = [
  { step: 'Discuss', desc: 'Understand your goals and timeline' },
  { step: 'Proposal', desc: 'Agree on scope and deliverables' },
  { step: 'Design & build', desc: 'Regular check-ins, iterate on feedback' },
  { step: 'Deliver', desc: 'Hand off design files or launch the site' },
];
