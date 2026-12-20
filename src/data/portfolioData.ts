export type ProjectCategory = 'Web Studio' | 'Analytics' | 'Portal';

export type InquiryTopic =
  | 'Website Development'
  | 'App Development'
  | 'Graphic Design'
  | 'Agri-Tech Collaboration'
  | 'General Inquiry';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: string;
  role: string;
  domain: string;
  liveUrl: string;
  summary: string;
  overview: string;
  highlights: string[];
  inquiryTopic: InquiryTopic;
  visualTheme: 'karyakita' | 'cmtaquant' | 'hmikomperta';
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  summary: string;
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
  sideNote: 'Blending digital craft, visual art, and agricultural insight.',
  metrics: [
    { value: '3+', label: 'Live Websites' },
    { value: '5', label: 'Key Roles & Committees' },
    { value: '1 Yr', label: 'Work Experience' },
  ],
  locationShort: 'Jember, East Java',
  locationFull: 'Jember, East Java, Indonesia',
  institution: 'Universitas Jember',
  availability: 'Available for website, app, graphic design, and agri-tech collaborations.',
  portraitUrl: '/assets/aistudio/daniel_hero_dark.png',
  portraitAlt: 'Portrait of Daniel Akmal wearing the Universitas Jember blazer',
  phoneDisplay: '0812-3262-6562',
  phoneHref: 'tel:+6281232626562',
  whatsappHref: 'https://wa.me/6281232626562',
  email: 'Danakm564@gmail.com',
  emailHref: 'mailto:Danakm564@gmail.com',
  instagramHandle: '@Da_nakm',
  instagramUrl: 'https://www.instagram.com/da_nakm',
  statement:
    'Great digital work connects clear function, honest visual craft, and real value for the communities it serves.',
  quoteCallout: "LET'S CREATE SOMETHING IMPACTFUL TOGETHER.",
  commissionNote:
    'Websites, web applications, graphic design, and digital tools for agriculture or student organizations.',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'karyakita',
    title: 'KaryaKita',
    subtitle: 'Web Design Studio & Catalog',
    category: 'Web Studio',
    status: 'Live website',
    role: 'Web Developer & Visual Designer',
    domain: 'karyakita.keismartfarm.my.id',
    liveUrl: 'https://karyakita.keismartfarm.my.id/',
    summary:
      'A Jember-based web design studio and catalog showing ready-to-browse website previews for Indonesian businesses.',
    overview:
      'KaryaKita brings web development and visual design together in one storefront. Business owners can review ready-made modern website previews before requesting a custom build.',
    highlights: [
      'Designed and built the KaryaKita website from initial layout to live deployment.',
      'Organized a free website preview catalog tailored to small and growing businesses in Indonesia.',
      'Structured responsive layouts so clients can evaluate services and visual direction quickly.',
    ],
    inquiryTopic: 'Website Development',
    visualTheme: 'karyakita',
  },
  {
    id: 'cmta-quant',
    title: 'CMTA Quant',
    subtitle: 'Quantitative Market Analysis Terminal',
    category: 'Analytics',
    status: 'Live web app',
    role: 'Web & App Developer',
    domain: 'cmtaquant.cure.my.id',
    liveUrl: 'https://cmtaquant.cure.my.id/',
    summary:
      'A real-time cryptocurrency market trend analyzer combining multi-timeframe confluence scoring and walk-forward backtesting.',
    overview:
      'CMTA Quant organizes market regime detection, a five-factor trend scoring engine, derivatives context, and walk-forward backtesting inside one focused analytical workspace.',
    highlights: [
      'Pairs market regime detection with a five-factor trend scoring engine.',
      'Combines multi-timeframe confluence readings and derivatives context in one screen.',
      'Includes a walk-forward backtesting workflow built for rapid data review.',
    ],
    inquiryTopic: 'App Development',
    visualTheme: 'cmtaquant',
  },
  {
    id: 'hmi-komperta-jember',
    title: 'HMI Komperta Jember',
    subtitle: 'Official Organization Portal',
    category: 'Portal',
    status: 'Live portal',
    role: 'Web Developer',
    domain: 'hmikompertajember.cure.my.id',
    liveUrl: 'https://hmikompertajember.cure.my.id/',
    summary:
      'Official digital portal for HMI Komisariat Pertanian Jember supporting member access, digital literacy, book lending, and news.',
    overview:
      'Built to centralize daily chapter operations for the Faculty of Agriculture chapter at Universitas Jember—covering member dashboards, login, new member registration, digital literacy materials, book lending, campus news, and LK-1 program details.',
    highlights: [
      'Built member dashboard, sign-in access, and online registration for incoming members.',
      'Added a digital literacy hub alongside book lending and chapter news updates.',
      'Organized dedicated LK-1 program information around student chapter workflows.',
    ],
    inquiryTopic: 'Website Development',
    visualTheme: 'hmikomperta',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Sc. in Agriculture',
    institution: 'Universitas Jember',
    period: '2024 – Present',
    note: 'Studying agriculture while building web platforms, student portals, and visual design work.',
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
    title: 'Work Experience in Bali',
    organization: 'Post-Graduation Role',
    period: '~1 Year',
    description:
      'Worked professionally after completing boarding school education, adapting quickly to a new environment before starting university at Universitas Jember.',
  },
  {
    id: 'panwaslu',
    title: 'Chair, Panwaslu Pemira',
    organization: 'BEM Faculty of Agriculture, Universitas Jember',
    period: 'Committee',
    description:
      'Led the student election supervisory committee for the faculty BEM election and coordinated member responsibilities.',
  },
  {
    id: 'dies-natalis',
    title: 'Publication, Documentation & Design — Dies Natalis',
    organization: 'Faculty of Agriculture, Universitas Jember',
    period: 'Committee',
    description:
      'Produced publication materials, event documentation, and visual design assets for the faculty anniversary celebration.',
  },
  {
    id: 'intermediate-training',
    title: 'Publication, Documentation & Design — Intermediate Training',
    organization: 'Student Training Event',
    period: 'Committee',
    description:
      'Designed event graphics, documented sessions, and kept visual materials consistent across the training program.',
  },
  {
    id: 'esa-satria',
    title: 'Member, ESA & SATRIA',
    organization: 'English Student Association · Pantri Patriot Bangsa',
    period: 'Organization',
    description:
      'Practiced English communication through ESA and supported campus order and prayer-time coordination with SATRIA.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'tech',
    label: 'Web & App',
    summary: 'Building responsive websites, web apps, and practical digital products.',
    items: ['Web Development', 'App Development', 'Digital Products'],
  },
  {
    id: 'design',
    label: 'Design & Visual Art',
    summary: 'Combining digital layout work with traditional hand-drawn craft.',
    items: ['Graphic Design', 'Painting', 'Lettering & Semi-Calligraphy'],
  },
  {
    id: 'leadership',
    label: 'Leadership',
    summary: 'Coordinating committees, student elections, and team deliverables.',
    items: ['Leadership', 'Team Coordination', 'Communication', 'Teamwork'],
  },
  {
    id: 'languages',
    label: 'Languages',
    summary: 'Working fluency in Indonesian and foundational English.',
    items: ['Indonesian', 'Basic English'],
  },
];

export const FOCUS_AREAS = [
  'Web & App Development',
  'Digital Technology',
  'Graphic Design',
  'Visual Art',
  'Agri-Tech Innovation',
  'Leadership',
] as const;

export const INQUIRY_TOPICS: readonly InquiryTopic[] = [
  'Website Development',
  'App Development',
  'Graphic Design',
  'Agri-Tech Collaboration',
  'General Inquiry',
] as const;
