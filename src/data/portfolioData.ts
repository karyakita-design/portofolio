export type ProjectCategory = 'Web Studio' | 'Analytics' | 'Portal';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  domain: string;
  liveUrl: string;
  summary: string;
  overview: string;
  highlights: string[];
  visualTheme: 'karyakita' | 'cmtaquant' | 'hmikomperta';
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: 'briefcase' | 'shield' | 'palette' | 'camera' | 'users';
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const PROFILE = {
  fullName: 'Daniel Akmal',
  displayFirst: 'DANIEL',
  displayLast: 'AKMAL',
  greeting: "Hello, I'm",
  signature: 'Daniel',
  topLeftRoles: ['WEB & APP DEVELOPER', 'GRAPHIC DESIGNER'],
  availabilityText: 'OPEN FOR COLLABORATION',
  roleHeadline: 'WEB & APP DEVELOPER, GRAPHIC DESIGNER & AGRICULTURE STUDENT',
  bio: 'I am an active Agriculture student at Universitas Jember with hands-on skills in web development, app building, graphic design, and visual art. Alongside leading campus organizations and committees, I enjoy crafting creative digital solutions with real-world impact—including innovation in agriculture.',
  locationShort: 'Jember, East Java',
  locationFull: 'Jember, East Java, Indonesia',
  sideNote: 'Blending digital craft, visual art, and agricultural insight.',
  portraitUrl: '/assets/aistudio/daniel_rim_cutout.png',
  portraitAlt: 'Portrait of Daniel Akmal wearing the Universitas Jember blazer',
  phoneDisplay: '0812-3262-6562',
  phoneHref: 'tel:+6281232626562',
  email: 'Danakm564@gmail.com',
  emailHref: 'mailto:Danakm564@gmail.com',
  instagramHandle: '@Da_nakm',
  instagramUrl: 'https://www.instagram.com/da_nakm',
  quote:
    'Great digital work connects clear function, honest visual craft, and real value for the communities it serves.',
  quoteCallout: "LET'S CREATE SOMETHING IMPACTFUL TOGETHER.",
  metrics: [
    { value: '3+', label: 'Live Websites' },
    { value: '5', label: 'Key Roles & Committees' },
    { value: '1 Yr', label: 'Work Experience' },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'karyakita',
    index: '01',
    title: 'KARYAKITA',
    subtitle: 'Web Design Studio & Catalog',
    category: 'Web Studio',
    year: 'Live',
    role: 'Web Developer & Visual Designer',
    domain: 'karyakita.keismartfarm.my.id',
    liveUrl: 'https://karyakita.keismartfarm.my.id/',
    summary:
      'A Jember-based web design studio and catalog showcasing modern free web design previews for businesses across Indonesia.',
    overview:
      'KaryaKita combines web development and visual creativity into a dedicated storefront where businesses can browse ready-made modern design previews and explore custom website creation services.',
    highlights: [
      'Designed and built the complete KaryaKita showcase website from concept to live deployment.',
      'Curated free web design preview catalog tailored for Indonesian businesses.',
      'Focused on crisp responsive layout, clear service positioning, and visual presentation.',
    ],
    visualTheme: 'karyakita',
  },
  {
    id: 'cmta-quant',
    index: '02',
    title: 'CMTA QUANT',
    subtitle: 'Real-Time Analysis Terminal',
    category: 'Analytics',
    year: 'Live',
    role: 'Web & App Developer',
    domain: 'cmtaquant.cure.my.id',
    liveUrl: 'https://cmtaquant.cure.my.id/',
    summary:
      'A real-time quantitative cryptocurrency market trend analyzer with multi-timeframe confluence scoring and backtesting.',
    overview:
      'CMTA Quant delivers a structured analytical workspace featuring market regime detection, a 5-factor trend scoring engine, derivatives interpretation, and walk-forward backtesting tools inside one terminal interface.',
    highlights: [
      'Market regime detection paired with a 5-factor trend scoring engine.',
      'Multi-timeframe confluence analysis and derivatives context in a single view.',
      'Walk-forward backtesting workflow designed for fast data interpretation.',
    ],
    visualTheme: 'cmtaquant',
  },
  {
    id: 'hmi-komperta-jember',
    index: '03',
    title: 'HMI KOMPERTA JEMBER',
    subtitle: 'Official Organization Portal',
    category: 'Portal',
    year: 'Live',
    role: 'Web Developer',
    domain: 'hmikompertajember.cure.my.id',
    liveUrl: 'https://hmikompertajember.cure.my.id/',
    summary:
      'Official digital portal for HMI Komisariat Pertanian Jember supporting member management, digital literacy, and news.',
    overview:
      'Built to centralize organizational operations for the Faculty of Agriculture chapter, bringing together member dashboards, login, new member registration, digital literacy resources, book lending, campus news, and LK-1 program access.',
    highlights: [
      'Member dashboard, login access, and online new member registration flow.',
      'Digital literacy hub alongside book lending and organization news updates.',
      'Dedicated LK-1 information portal tailored to student chapter workflows.',
    ],
    visualTheme: 'hmikomperta',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Sc. in Agriculture',
    institution: 'Universitas Jember',
    period: '2024 – Present',
  },
  {
    degree: 'Senior High School',
    institution: 'SMA 1 Ibrahimy Sukorejo',
    period: '2020 – 2023',
  },
  {
    degree: 'Junior High School',
    institution: 'SMP 1 Ibrahimy Sukorejo',
    period: '2017 – 2020',
  },
  {
    degree: 'Elementary School',
    institution: 'SD Negeri 1 Trigonco',
    period: '2011 – 2017',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bali-work',
    index: '01',
    title: 'WORK EXPERIENCE IN BALI',
    organization: 'Post-Graduation Role',
    period: '~1 Year',
    description:
      'Worked professionally after completing boarding school education, adapting rapidly to a new environment before enrolling at Universitas Jember.',
    icon: 'briefcase',
  },
  {
    id: 'panwaslu',
    index: '02',
    title: 'CHAIR, PANWASLU PEMIRA',
    organization: 'BEM Faculty of Agriculture',
    period: 'Committee',
    description:
      'Led the student election supervisory committee for the faculty BEM election and coordinated member responsibilities.',
    icon: 'shield',
  },
  {
    id: 'dies-natalis',
    index: '03',
    title: 'PDD — DIES NATALIS',
    organization: 'Faculty of Agriculture, UNEJ',
    period: 'Committee',
    description:
      'Contributed to publication, documentation, and visual design materials for the faculty anniversary celebration.',
    icon: 'palette',
  },
  {
    id: 'intermediate-training',
    index: '04',
    title: 'PDD — INTERMEDIATE TRAINING',
    organization: 'Student Training Event',
    period: 'Committee',
    description:
      'Produced publication graphics, event documentation, and cohesive visual assets across training sessions.',
    icon: 'camera',
  },
  {
    id: 'esa-satria',
    index: '05',
    title: 'ESA & SATRIA MEMBER',
    organization: 'English Student Assoc. · Pantri Patriot Bangsa',
    period: 'Organization',
    description:
      'Active in English skill development through ESA and contributed to campus security and prayer-time guidance with SATRIA.',
    icon: 'users',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'tech',
    label: 'Tech & Dev',
    items: ['Web Development', 'App Development', 'Digital Products'],
  },
  {
    id: 'design',
    label: 'Design & Art',
    items: ['Graphic Design', 'Painting', 'Lettering & Semi-Calligraphy'],
  },
  {
    id: 'leadership',
    label: 'Leadership',
    items: ['Leadership', 'Team Coordination', 'Communication', 'Teamwork'],
  },
  {
    id: 'languages',
    label: 'Languages',
    items: ['Indonesian', 'Basic English'],
  },
];

export const INTERESTS = [
  'Web & App Development',
  'Digital Technology',
  'Graphic Design',
  'Visual Art',
  'Agri-Tech Innovation',
  'Leadership',
] as const;

export const INQUIRY_TOPICS = [
  'Website Development',
  'App Development',
  'Graphic Design',
  'Agri-Tech Collaboration',
  'General Inquiry',
] as const;
