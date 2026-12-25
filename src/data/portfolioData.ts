export type ProjectId =
  | 'chitra-saathi'
  | 'assessment'
  | 'aurum'
  | 'climers'
  | 'ecosphere'
  | 'wispr'
  | 'campushub';

export interface ChapterMeta {
  id: string;
  num: string;
  act: string;
  label: string;
  shortTitle: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'intro', num: '01', act: 'ACT 01', label: '01 / 14', shortTitle: 'Intro Movie' },
  { id: 'home', num: '02', act: 'ACT 01', label: '02 / 14', shortTitle: 'The Beginning' },
  { id: 'about', num: '03', act: 'ACT 01', label: '03 / 14', shortTitle: 'About Me' },
  { id: 'journey', num: '04', act: 'ACT 01', label: '04 / 14', shortTitle: 'My Journey' },
  { id: 'projects', num: '05', act: 'ACT 02', label: '05 / 14', shortTitle: 'Project Laboratory' },
  { id: 'case-studies', num: '06', act: 'ACT 02', label: '06 / 14', shortTitle: 'Project Case Studies' },
  { id: 'skills', num: '07', act: 'ACT 02', label: '07 / 14', shortTitle: 'My Skills' },
  { id: 'arsenal', num: '08', act: 'ACT 02', label: '08 / 14', shortTitle: 'Development Arsenal' },
  { id: 'missions', num: '09', act: 'ACT 03', label: '09 / 14', shortTitle: 'Hackathon Missions' },
  { id: 'leadership', num: '10', act: 'ACT 03', label: '10 / 14', shortTitle: 'Leadership & Community' },
  { id: 'achievements', num: '11', act: 'ACT 03', label: '11 / 14', shortTitle: 'Achievements & Milestones' },
  { id: 'beyond', num: '12', act: 'ACT 03', label: '12 / 14', shortTitle: 'Beyond Coding' },
  { id: 'next-chapter', num: '13', act: 'ACT 04', label: '13 / 14', shortTitle: 'The Next Chapter' },
  { id: 'contact', num: '14', act: 'ACT 04', label: '14 / 14', shortTitle: 'Contact' },
];

export const TOTAL_CHAPTERS = CHAPTERS.length;

export function getChapterLabel(id: string): string {
  const ch = CHAPTERS.find((c) => c.id === id);
  return ch ? `${ch.num} / ${String(TOTAL_CHAPTERS).padStart(2, '0')}` : '';
}

export interface ArchitectureNode {
  step: string;
  detail?: string;
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  labelShort: string;
  subtitle: string;
  accent: string;
  accentDark: string;
  accentSoft: string;
  onShelf: boolean;
  bottleSrc?: string;
  bottleAlt?: string;
  context?: string;
  team?: string;
  role?: string;
  problem: string;
  objective: string;
  contribution: string;
  summary: string;
  highlights: { label: string; value: string }[];
  techStack: string[];
  implementationNotes: string[];
  outcome?: string;
  repoUrl?: string;
  workflow?: ArchitectureNode[];
  workflowLabel?: string;
  stages?: { number: string; title: string }[];
  labelBox?: {
    top: string;
    left: string;
    width: string;
    height: string;
    rotate?: string;
  };
}

export const OWNER = {
  storyTitle: 'THE MAKING OF A DEVELOPER',
  name: 'KANISHK',
  subtitle: 'DEVELOPER',
  intro:
    'Curious about technology. Interested in building useful products. Always exploring the intersection of software, AI and creative problem-solving.',
  degree: 'Second-year B.Tech Computer Science student',
  university: 'Ramdeobaba University, Nagpur',
  cgpa: '8.76',
  section: 'A13',
  year: '02',
  role: 'Class Representative, Section A13',
  facts: [
    { num: '02', label: 'YEAR' },
    { num: 'A13', label: 'SECTION' },
    { num: '8.76', label: 'CGPA' },
  ],
};

export interface SkillCategory {
  id: string;
  title: string;
  depth: number;
  rotate: number;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'PROGRAMMING',
    depth: 1.0,
    rotate: -2.5,
    items: ['C', 'Java', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    depth: 0.78,
    rotate: 2.2,
    items: ['HTML', 'CSS', 'React', 'Next.js'],
  },
  {
    id: 'backend',
    title: 'BACKEND',
    depth: 1.12,
    rotate: -1.8,
    items: ['Node.js', 'Express', 'FastAPI'],
  },
  {
    id: 'database',
    title: 'DATABASE',
    depth: 0.86,
    rotate: 2.8,
    items: ['MongoDB', 'ChromaDB'],
  },
  {
    id: 'ai',
    title: 'AI & INTEGRATION',
    depth: 1.05,
    rotate: -2.2,
    items: ['LangGraph', 'Agora', 'Deepgram'],
  },
  {
    id: 'tools',
    title: 'TOOLS',
    depth: 0.74,
    rotate: 1.6,
    items: ['Git', 'GitHub', 'Linux', 'VS Code'],
  },
];

export const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'kanishkpatil.kp21@gmail.com',
    href: 'mailto:kanishkpatil.kp21@gmail.com',
    external: false,
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: 'GITHUB',
    href: 'https://github.com/KANISHK-PATIL',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'LINKEDIN',
    href: 'https://www.linkedin.com/in/kanishk-patil-157aa12b5/',
    external: true,
  },
  {
    id: 'resume',
    label: 'RESUME',
    value: 'RESUME',
    href: 'https://docs.google.com/document/d/1BYGfzuVSrY3poNQk5xQTHzNGZ89Cw7EA/edit?usp=drive_link&ouid=105039577219804026089&rtpof=true&sd=true',
    external: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chitra-saathi',
    index: '01',
    title: 'Chitra Saathi',
    labelShort: 'CHITRA',
    subtitle: 'AI Powered Multimodal Diagram Explorer',
    accent: '#D7140E',
    accentDark: '#8F0B07',
    accentSoft: 'rgba(215, 20, 14, 0.14)',
    onShelf: true,
    bottleSrc: '/assets/projects/climers/bottle-climers.webp',
    bottleAlt: 'Hand-inked bottle representing Chitra Saathi',
    role: 'Team Lead',
    repoUrl: 'https://github.com/KANISHK-PATIL/Chitra-Saathi',
    problem:
      'Making visual diagrams accessible for visually impaired students.',
    objective:
      'Build an AI powered multimodal diagram explorer for visually impaired students.',
    contribution: 'Team Lead, overseeing direction and development.',
    summary:
      'AI powered multimodal diagram explorer for visually impaired students.',
    highlights: [
      { label: 'Role', value: 'Team Lead' },
      { label: 'Language', value: 'JavaScript' },
      { label: 'Live Demo', value: 'chitra-saathi.vercel.app' },
    ],
    techStack: ['JavaScript', 'AI Multimodal', 'Accessibility'],
    implementationNotes: [
      'Live deployment available at https://chitra-saathi.vercel.app',
      'Source repository: https://github.com/KANISHK-PATIL/Chitra-Saathi',
    ],
    labelBox: { top: '48%', left: '17%', width: '46%', height: '28%', rotate: '0deg' },
  },
  {
    id: 'assessment',
    index: '02',
    title: 'Candidate Assessment Platform',
    labelShort: 'ASSESS',
    subtitle: 'Three-Stage Evaluation Workflow',
    accent: '#F2D21B',
    accentDark: '#8F7600',
    accentSoft: 'rgba(242, 210, 27, 0.18)',
    onShelf: true,
    bottleSrc: '/assets/projects/assessment/bottle-assessment.webp',
    bottleAlt:
      'Hand-inked square-shouldered vintage bottle filled with golden yellow liquid representing the Candidate Assessment Platform project',
    repoUrl: 'https://github.com/KANISHK-PATIL/RECRUITMENT-ASSESSMENT',
    problem:
      'Structuring candidate evaluation consistently across multiple sequential stages.',
    objective:
      'Deliver a full-stack web platform organizing evaluations into three clear stages.',
    contribution: 'Full-stack development across React frontend and Node.js/Express/MongoDB backend.',
    summary:
      'A three-stage candidate assessment platform built with a full-stack JavaScript architecture using React, Node.js, Express, and MongoDB.',
    highlights: [
      { label: 'Structure', value: 'Three-Stage Assessment' },
      { label: 'Stack', value: 'React, Node.js, Express, MongoDB' },
      { label: 'Live Demo', value: 'recruitment-assessment-tau.vercel.app' },
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    implementationNotes: [
      'Live deployment available at https://recruitment-assessment-tau.vercel.app',
      'Source repository: https://github.com/KANISHK-PATIL/RECRUITMENT-ASSESSMENT',
    ],
    stages: [
      { number: '01', title: 'Stage One' },
      { number: '02', title: 'Stage Two' },
      { number: '03', title: 'Stage Three' },
    ],
    labelBox: { top: '48%', left: '14%', width: '44%', height: '25%', rotate: '2deg' },
  },
  {
    id: 'aurum',
    index: '03',
    title: 'Aurum',
    labelShort: 'AURUM',
    subtitle: 'JavaScript Repository',
    accent: '#F2D21B',
    accentDark: '#8F7600',
    accentSoft: 'rgba(242, 210, 27, 0.16)',
    onShelf: true,
    bottleSrc: '/assets/projects/ecosphere/bottle-ecosphere.webp',
    bottleAlt: 'Hand-inked apothecary flask representing Aurum',
    repoUrl: 'https://github.com/KANISHK-PATIL/AURUM',
    problem: 'Detailed problem statement not yet documented in the GitHub repository description.',
    objective: 'Indexed on GitHub as a JavaScript project.',
    contribution: 'Repository owner: KANISHK-PATIL.',
    summary:
      'Public JavaScript repository hosted on GitHub under KANISHK-PATIL/AURUM.',
    highlights: [
      { label: 'Primary Language', value: 'JavaScript' },
      { label: 'Repository', value: 'KANISHK-PATIL/AURUM' },
    ],
    techStack: ['JavaScript'],
    implementationNotes: [
      'Source repository: https://github.com/KANISHK-PATIL/AURUM',
    ],
    labelBox: { top: '57%', left: '29%', width: '41%', height: '18%', rotate: '0deg' },
  },
  {
    id: 'climers',
    index: '04',
    title: 'CLIMERS',
    labelShort: 'CLIMERS',
    subtitle: 'BiLSTM Climate Prediction Model',
    accent: '#2AA9E0',
    accentDark: '#12648A',
    accentSoft: 'rgba(42, 169, 224, 0.16)',
    onShelf: true,
    bottleSrc: '/assets/projects/climers/bottle-climers.webp',
    bottleAlt:
      'Hand-inked tall faceted glass decanter filled with cyan liquid representing the CLIMERS climate prediction project',
    context: 'Bharatiya Antariksh Hackathon 2026',
    problem:
      'Regional climate forecasting requires capturing multi-year temporal patterns across diverse districts.',
    objective:
      'Build a BiLSTM-based climate prediction model covering 20 districts of Maharashtra using historical data from 2019-2025.',
    contribution: 'Climate modeling, preprocessing flow, and hackathon implementation.',
    summary:
      'A BiLSTM-based climate prediction model designed for regional forecasting across Maharashtra using multi-year historical data.',
    highlights: [
      { label: 'Model', value: 'BiLSTM Sequence Network' },
      { label: 'Coverage', value: '20 Districts of Maharashtra' },
      { label: 'Data Window', value: 'Historical 2019-2025' },
      { label: 'Context', value: 'Bharatiya Antariksh Hackathon 2026' },
    ],
    techStack: ['BiLSTM', 'Python', 'Time-Series Forecasting', 'Climate Data Modeling'],
    implementationNotes: [
      'Uses multi-year historical climate records spanning 2019-2025.',
      'Scoped to 20 districts across Maharashtra for district-level forecasting.',
    ],
    workflowLabel: 'EXPLANATORY MODEL FLOW',
    workflow: [
      { step: 'Historical Climate Data' },
      { step: 'Data Preprocessing' },
      { step: 'BiLSTM Model' },
      { step: 'Climate Prediction' },
      { step: 'District-level Results' },
    ],
    labelBox: { top: '48%', left: '17%', width: '46%', height: '28%', rotate: '0deg' },
  },
  {
    id: 'ecosphere',
    index: '05',
    title: 'EcoSphere',
    labelShort: 'ECOSPHERE',
    subtitle: 'Real-Time Voice AI Sales Agent',
    accent: '#62D26F',
    accentDark: '#267A32',
    accentSoft: 'rgba(98, 210, 111, 0.16)',
    onShelf: true,
    bottleSrc: '/assets/projects/ecosphere/bottle-ecosphere.webp',
    bottleAlt:
      'Hand-inked round-bellied apothecary flask with dripping wax seal filled with emerald green liquid representing the EcoSphere voice AI project',
    context: 'EchoSphere Hackathon',
    team: 'Winners4',
    role: 'Backend development and integration',
    repoUrl: 'https://github.com/KANISHK-PATIL/AI_SALES_AGENT',
    problem:
      'Live conversational sales interactions demand low-latency voice streaming, speech processing, retrieval, and agent orchestration working together.',
    objective:
      'Build a real-time voice AI sales agent integrating voice transport, speech transcription, vector retrieval, and stateful agent flows.',
    contribution: 'Backend development and integration (Team Winners4).',
    summary:
      'A real-time voice AI sales agent built for live conversational interaction, powered by an orchestrated backend pipeline combining speech, retrieval, and agent workflows.',
    highlights: [
      { label: 'Hackathon', value: 'EchoSphere Hackathon' },
      { label: 'Team', value: 'Winners4' },
      { label: 'Contribution', value: 'Backend Development & Integration' },
    ],
    techStack: ['LangGraph', 'FastAPI', 'ChromaDB', 'Agora', 'Deepgram'],
    implementationNotes: [
      'Backend API layer built with FastAPI connecting real-time voice services to the AI workflow.',
      'Source repository: https://github.com/KANISHK-PATIL/AI_SALES_AGENT',
    ],
    workflowLabel: 'EXPLANATORY VOICE PIPELINE',
    workflow: [
      { step: 'User Voice' },
      { step: 'Agora' },
      { step: 'Deepgram' },
      { step: 'LangGraph' },
      { step: 'AI Agent' },
      { step: 'ChromaDB' },
      { step: 'Response' },
    ],
    labelBox: { top: '57%', left: '29%', width: '41%', height: '18%', rotate: '0deg' },
  },
  {
    id: 'wispr',
    index: '06',
    title: 'WISPR',
    labelShort: 'WISPR',
    subtitle: 'TypeScript Project',
    accent: '#2AA9E0',
    accentDark: '#12648A',
    accentSoft: 'rgba(42, 169, 224, 0.14)',
    onShelf: true,
    bottleSrc: '/assets/projects/assessment/bottle-assessment.webp',
    bottleAlt: 'Hand-inked bottle representing WISPR',
    repoUrl: 'https://github.com/KANISHK-PATIL/WISPR',
    problem: 'Detailed problem statement not yet documented in the GitHub repository description.',
    objective: 'TypeScript web project deployed on Vercel.',
    contribution: 'Repository owner: KANISHK-PATIL.',
    summary:
      'Public TypeScript repository hosted on GitHub with a live deployment on Vercel.',
    highlights: [
      { label: 'Primary Language', value: 'TypeScript' },
      { label: 'Live Demo', value: 'wispr-tau.vercel.app' },
    ],
    techStack: ['TypeScript'],
    implementationNotes: [
      'Live deployment available at https://wispr-tau.vercel.app',
      'Source repository: https://github.com/KANISHK-PATIL/WISPR',
    ],
    labelBox: { top: '48%', left: '14%', width: '44%', height: '25%', rotate: '2deg' },
  },
  {
    id: 'campushub',
    index: '07',
    title: 'CampusHub',
    labelShort: 'CAMPUS',
    subtitle: 'Python Repository',
    accent: '#62D26F',
    accentDark: '#267A32',
    accentSoft: 'rgba(98, 210, 111, 0.14)',
    onShelf: true,
    bottleSrc: '/assets/projects/climers/bottle-climers.webp',
    bottleAlt: 'Hand-inked bottle representing CampusHub',
    repoUrl: 'https://github.com/KANISHK-PATIL/CAMPUS-HUB',
    problem: 'Detailed problem statement not yet documented in the GitHub repository description.',
    objective: 'Indexed on GitHub as a Python project.',
    contribution: 'Repository owner: KANISHK-PATIL.',
    summary:
      'Public Python repository hosted on GitHub under KANISHK-PATIL/CAMPUS-HUB.',
    highlights: [
      { label: 'Primary Language', value: 'Python' },
      { label: 'Repository', value: 'KANISHK-PATIL/CAMPUS-HUB' },
    ],
    techStack: ['Python'],
    implementationNotes: [
      'Source repository: https://github.com/KANISHK-PATIL/CAMPUS-HUB',
    ],
    labelBox: { top: '48%', left: '17%', width: '46%', height: '28%', rotate: '0deg' },
  },
];

export const SHELF_PROJECTS = PROJECTS;
