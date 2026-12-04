import type { Service } from '@/types/content'

export const services: Service[] = [
  {
    slug: 'it-consulting',
    title: 'IT Counseling & Advisory',
    description:
      'Clear advice on tech roadmaps, systems and digital transformation, before you spend money.',
    icon: 'Compass',
    pillar: 'advise',
    headline: 'Make the right tech decisions before you spend.',
    intro:
      'Before you hire developers or buy software, talk to us. We help you understand your options, avoid expensive mistakes and build a plan that fits your budget and goals.',
    whoItsFor: [
      'Founders deciding which technology to use for their product',
      'Businesses evaluating software tools, vendors or ERP systems',
      'Organizations planning a digital transformation or IT upgrade',
    ],
    whatYouGet: [
      'A written technology roadmap tailored to your business',
      'Honest evaluation of your current systems and tools',
      'Clear recommendations with estimated costs and timelines',
      'A second opinion on vendor proposals and quotes',
      'Ongoing advisory sessions as your plans evolve',
    ],
    examples: [
      'A school evaluating student management systems — we mapped their needs, shortlisted 3 vendors and saved them from an expensive mismatch',
      'A startup choosing between building custom software and buying an off-the-shelf tool — we analyzed both options and gave a clear recommendation',
      'A business planning to migrate their data to the cloud — we designed the architecture and helped them choose the right provider',
    ],
    timeline: 'Initial advisory session in 1 week. Full roadmap in 2–3 weeks.',
    startingPrice: '[[ADD: starting price]]',
  },
  {
    slug: 'websites-web-apps',
    title: 'Websites & Web Apps',
    description:
      'Fast, responsive websites, web portals and WordPress sites that turn visitors into clients.',
    icon: 'Globe',
    pillar: 'build',
    headline: 'A website that actually brings you clients.',
    intro:
      'We build websites and web applications that load fast, look professional and are built to rank on Google. From simple business sites to full web portals and customer-facing tools.',
    whoItsFor: [
      'Businesses that need a professional website that generates enquiries',
      'Startups that need a web portal or customer dashboard',
      'Organizations that need a WordPress site they can update themselves',
    ],
    whatYouGet: [
      'A fast, mobile-friendly website built to your specifications',
      'SEO foundations built in from day one',
      'A content management system you can update without a developer',
      'Contact forms, booking systems or e-commerce as needed',
      'Hosting setup and domain configuration',
      'One month of post-launch support',
    ],
    examples: [
      'A law firm — a clean, fast WordPress site with a lead capture form that now gets enquiries every week',
      'A logistics company — a web portal where clients can track their shipments and download invoices',
      'A university department — a news and events website the department staff manage themselves',
    ],
    timeline: 'Simple website in 2–3 weeks. Web portal in 4–8 weeks.',
    startingPrice: '[[ADD: starting price]]',
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile Apps',
    description: 'Android and iOS apps your customers enjoy using.',
    icon: 'Smartphone',
    pillar: 'build',
    headline: 'An app your customers will actually use.',
    intro:
      'We design and build mobile apps for Android and iOS. Clean interfaces, smooth performance and built around how your customers actually behave.',
    whoItsFor: [
      'Businesses that want to offer a mobile experience to their customers',
      'Startups building a consumer or B2B app as their core product',
      'Organizations that need an internal app for their field teams',
    ],
    whatYouGet: [
      'A fully designed and developed Android and/or iOS app',
      'App Store and Google Play submission and setup',
      'Push notifications, user authentication and offline support where needed',
      'Integration with your existing systems or APIs',
      'Post-launch support and update plan',
    ],
    examples: [
      'A delivery business — a customer app to place orders and track delivery in real time',
      'A healthcare clinic — a patient app to book appointments and receive reminders',
      'A retailer — a loyalty and rewards app that increased repeat purchases',
    ],
    timeline: 'MVP in 6–10 weeks depending on complexity.',
    startingPrice: '[[ADD: starting price]]',
  },
  {
    slug: 'ai-solutions',
    title: 'AI Solutions & Agents',
    description:
      'AI agents and smart automations that save your team hours every week.',
    icon: 'Bot',
    pillar: 'build',
    headline: 'Let AI handle the work your team repeats every day.',
    intro:
      'We build AI agents and smart automations that work inside your existing tools — email, spreadsheets, CRM and documents. Human approval where it matters. You own the code.',
    whoItsFor: [
      'Operations teams losing hours to manual, repeated tasks every week',
      'Businesses that want AI assistance without replacing their existing tools',
      'Founders who want to explore where AI can genuinely help their business',
    ],
    whatYouGet: [
      'A scoped AI agent or automation built for your specific workflow',
      'Integration with your existing tools — email, CRM, spreadsheets, documents',
      'Human-in-the-loop approvals where your team needs to stay in control',
      'Full code ownership — runs in your infrastructure, your API keys',
      'Documentation and training so your team can use and update it',
    ],
    examples: [
      'An e-commerce team — an agent that reads customer support emails, drafts replies and flags complex cases for a human',
      'A recruitment firm — an agent that screens CVs, scores candidates and schedules interviews automatically',
      'A finance team — an automation that extracts data from invoices, matches them to purchase orders and flags discrepancies',
    ],
    timeline: 'Most single-agent projects: 2–4 weeks from scope to delivery.',
    startingPrice: '[[ADD: starting price]]',
  },
  {
    slug: 'ui-ux-graphic-design',
    title: 'UI/UX & Graphic Design',
    description:
      'Interfaces, brand identity, logos and graphics that make you look professional.',
    icon: 'PenTool',
    pillar: 'build',
    headline: 'Look as good as the work you do.',
    intro:
      'We design digital interfaces and brand materials that are clear, consistent and professional. From the first wireframe to the final logo, we make sure everything fits together.',
    whoItsFor: [
      'Startups that need a brand identity and UI design before they build',
      'Businesses that need to redesign a confusing or outdated interface',
      'Organizations that need marketing materials, presentations and graphics',
    ],
    whatYouGet: [
      'User research and wireframes before any visual design',
      'High-fidelity designs in Figma, ready for developers',
      'Brand identity: logo, color palette, typography and usage guidelines',
      'Marketing materials: presentations, social media graphics, brochures',
      'Design system documentation for consistent future work',
    ],
    examples: [
      'A fintech startup — a full brand identity and mobile app UI designed from scratch, handed over as a Figma file ready for development',
      'A logistics platform — a redesigned dashboard that reduced support tickets by simplifying the most-used screens',
      'A consultancy — a pitch deck template and social media kit used across all client proposals',
    ],
    timeline: 'Brand identity in 1–2 weeks. Full UI design in 3–5 weeks.',
    startingPrice: '[[ADD: starting price]]',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    description:
      'SEO, social media management and content that bring real customers.',
    icon: 'TrendingUp',
    pillar: 'grow',
    headline: 'Get found by the customers who are already looking for you.',
    intro:
      'We help businesses grow their online presence through honest, sustainable digital marketing. SEO that builds over time, social media that actually engages your audience and content that answers the right questions.',
    whoItsFor: [
      'Businesses with a good product that struggle to get found online',
      'Companies that want to reduce their dependence on paid advertising',
      'Organizations that need consistent content and social media presence',
    ],
    whatYouGet: [
      'An SEO audit and keyword strategy built around your real customers',
      'On-page SEO improvements to your existing website',
      'Monthly blog posts or content pieces targeting your keywords',
      'Social media management across the platforms your audience uses',
      'A monthly report with rankings, traffic and what we did',
    ],
    examples: [
      'A law firm — went from page 4 to page 1 on Google for their main service keywords in 6 months',
      'An e-commerce store — 3x organic traffic in 9 months through a consistent content and SEO strategy',
      'A B2B software company — LinkedIn content that generated inbound enquiries in the first quarter',
    ],
    timeline: 'SEO results in 3–6 months. Social media content starts in week 1.',
    startingPrice: '[[ADD: starting price]]',
  },
]
