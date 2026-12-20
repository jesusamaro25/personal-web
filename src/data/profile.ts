export const profile = {
  name: 'Jesús Amaro',
  role: 'Full Stack Developer',
  headline: 'I build web and mobile applications.',
  summary:
    'Computer engineer working on web and mobile products since 2018. I have collaborated with companies worldwide, contributing what I know and learning from my teammates.',
  about:
    'My great passions are technology, travel, video games, sports, friendship and family.',
  email: 'contact@jesusamaro.dev',
  links: [
    { label: 'GitHub', href: 'https://github.com/jesusamaro25' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jesus-amaro-developer/' },
    { label: 'Instagram', href: 'https://www.instagram.com/jesusamaro_/' },
  ],
};

export const projects = [
  {
    name: 'MyStrengthBook',
    kind: 'Web & mobile',
    description: 'New features and maintenance for the MyStrengthBook web and mobile apps.',
    stack: ['React', 'Next.js', 'React Native', 'Node.js'],
  },
  {
    name: 'FincaViva',
    kind: 'Personal project · Mobile',
    description:
      'Cattle farm management: animals and their lineage, pregnancies, births, milk records and reports.',
    stack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    name: 'Power outage monitor',
    kind: 'Personal project · Hardware & web',
    description:
      'A small ESP32 board reports that the power is on. When it goes quiet, the server logs an outage, keeps the history and estimates when the power may return.',
    stack: ['ESP32', 'Arduino', 'Node.js', 'Docker'],
  },
  {
    name: 'Innpactia back offices',
    kind: 'Web',
    description:
      'The Innpactia web app and internal tools for process optimization and team performance measurement using the Asana API.',
    stack: ['Angular', 'NgRx', 'Node.js', 'Redis'],
  },
  {
    name: 'COVID-19 SPS',
    kind: 'Mobile',
    description:
      'A clinical scale that predicts severity in adult patients with SARS-CoV-2 infection, built for a hospital.',
    stack: ['Flutter', 'Dart'],
  },
];

export const experience = [
  {
    period: 'Aug 2022 — Present',
    role: 'Full Stack Developer',
    company: 'MyStrengthBook',
    description:
      'Web and mobile applications with React, Next.js, React Native and Node.js: payments with Stripe, job queues, AWS integrations and an MCP server.',
  },
  {
    period: 'Jul 2021 — Aug 2022',
    role: 'Full Stack Developer',
    company: 'Innpactia',
    description: 'Web application and back offices with Angular and Node.js.',
  },
  {
    period: 'Oct 2021',
    role: 'Mobile Developer',
    company: 'Dr. Armando Velásquez Mago Sentinel Hospital',
    description: 'Flutter application to predict COVID-19 severity.',
  },
  {
    period: 'Sep 2020 — Aug 2021',
    role: 'Front-end Developer',
    company: 'Conocimiento Corporativo',
    description: 'Several web applications with Angular, NgRx and PrimeNG.',
  },
  {
    period: 'Apr 2020 — Aug 2020',
    role: 'Front-end Developer',
    company: 'Binaural',
    description: 'AmbLeMa and Casino Bonus Center web applications with Angular.',
  },
  {
    period: '2019',
    role: 'Development Coordinator',
    company: 'Lisandro Alvarado Central-Western University',
    description: 'Mobile application for an electronics repair company, as final degree project.',
  },
  {
    period: '2018',
    role: 'Intern',
    company: 'Marna Garage',
    description: 'Front end of a web application for a mining company.',
  },
];

export const skills = [
  { group: 'Front-end', items: ['TypeScript', 'JavaScript', 'React', 'Redux', 'Next.js', 'Angular', 'Tailwind CSS', 'Sass'] },
  { group: 'Back-end', items: ['Node.js', 'Express', 'NestJS', 'MongoDB', 'PostgreSQL', 'SQL', 'Redis', 'BullMQ', 'AWS', 'Stripe', 'MCP servers', 'Jest'] },
  { group: 'Mobile', items: ['React Native', 'Flutter', 'Ionic', 'Firebase', 'Fastlane'] },
  { group: 'Hardware', items: ['ESP32', 'Arduino'] },
];

export const education = {
  degree: 'Computer Engineering',
  school: 'Lisandro Alvarado Central-Western University',
};
