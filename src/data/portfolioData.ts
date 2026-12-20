export type ProjectCategory =
  | 'Web Studio'
  | 'Portal'
  | 'Web App'
  | 'AI & 3D'
  | 'Agri-Tech'
  | 'Analytics';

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
  previewUrl: string;
  previewAlt: string;
  summary: string;
  overview: string;
  highlights: string[];
  inquiryTopic: InquiryTopic;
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
    { value: '7+', label: 'Live Websites & Apps' },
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
    previewUrl: '/assets/projects/karyakita.jpg',
    previewAlt: 'KaryaKita website design catalog storefront preview',
    summary:
      'A Jember-based web design studio and catalog with 17+ ready-to-browse website previews across 8 business categories.',
    overview:
      'KaryaKita brings web development and visual design together in one storefront where businesses in Indonesia can explore 17+ modern website designs across 8 categories before commissioning a custom build.',
    highlights: [
      'Designed and built the complete KaryaKita storefront and dashboard from concept to deployment.',
      'Organized 17+ interactive website previews spanning 8 business categories.',
      'Structured clear pricing tiers and project onboarding flow for local and growing businesses.',
    ],
    inquiryTopic: 'Website Development',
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
    previewUrl: '/assets/projects/hmi-komperta.jpg',
    previewAlt: 'HMI Komisariat Pertanian Jember official portal homepage',
    summary:
      'Official digital portal for HMI Komisariat Pertanian Jember supporting cadre registration, digital literacy, news, and LK-1 programs.',
    overview:
      'Built to centralize chapter operations for HMI Komisariat Pertanian at Universitas Jember—bringing together online cadre registration, member/admin dashboards, digital literacy collections, book lending, campus news, and LK-1 information.',
    highlights: [
      'Built online cadre registration alongside member and admin dashboards.',
      'Added a digital literacy library, book lending workflow, and chapter news hub.',
      'Organized dedicated LK-1 program details tailored to student chapter workflows.',
    ],
    inquiryTopic: 'Website Development',
  },
  {
    id: 'private-share',
    title: 'Private Share',
    subtitle: 'Temporary Private File Sharing',
    category: 'Web App',
    status: 'Live web app',
    role: 'Web & App Developer',
    domain: 'private-share.cure.my.id',
    liveUrl: 'https://private-share.cure.my.id/',
    previewUrl: '/assets/projects/private-share.jpg',
    previewAlt: 'Private Share temporary room file sharing interface with QR code and drag-and-drop upload',
    summary:
      'Fast private room file transfer with 6-character room codes, QR pairing, 500 MB room storage, and automatic expiration.',
    overview:
      'Private Share lets users transfer photos, videos, and documents between devices without account friction—pairing devices via a 6-character room code or QR code with drag-and-drop multi-file uploads and automatic room expiry.',
    highlights: [
      'Instant private rooms paired by 6-character code, shareable link, or QR code.',
      'Supports drag-and-drop multi-file transfers up to 500 MB per room.',
      'Automatic room cleanup timer and one-click manual room deletion for privacy.',
    ],
    inquiryTopic: 'App Development',
  },
  {
    id: 'virtual-office',
    title: 'Virtual Office — AI Workforce Ecosystem',
    subtitle: '3D Interactive AI Workspace',
    category: 'AI & 3D',
    status: 'Live web app',
    role: 'Web & App Developer',
    domain: 'web-danakm564.vercel.app/office',
    liveUrl: 'https://web-danakm564.vercel.app/office',
    previewUrl: '/assets/projects/virtual-office.jpg',
    previewAlt: 'Virtual Office 3D AI Workforce Ecosystem workspace view',
    summary:
      'Interactive 3D virtual office (Kantor 3D) to monitor live AI employee activity, room states, tasks, and business operations.',
    overview:
      'Virtual Office visualizes an AI workforce inside a live 3D floor plan where users can inspect active tasks, lounge/working desk states, fullscreen office view, and toggle a lightweight 2D mode alongside task and business management panels.',
    highlights: [
      'Real-time 3D virtual office scene displaying AI employees across desks and lounge zones.',
      'Includes fullscreen mode and a lightweight 2D fallback for lower-powered devices.',
      'Integrated navigation for tasks, AI staff directories, and business settings.',
    ],
    inquiryTopic: 'App Development',
  },
  {
    id: 'myself',
    title: 'myself — Better Plan. Happier Me.',
    subtitle: 'Personal Planning & Focus Workspace',
    category: 'Web App',
    status: 'Live web app',
    role: 'Web & App Developer',
    domain: 'mylife-eosin-kappa.vercel.app',
    liveUrl: 'https://mylife-eosin-kappa.vercel.app/',
    previewUrl: '/assets/projects/myself.png',
    previewAlt: 'myself personal planning dashboard with daily progress bar, journal, focus timer, and monthly calendar',
    summary:
      'Personal productivity dashboard combining daily target progress, focus timer, personal journal, priority tasks, and monthly calendar.',
    overview:
      'myself brings daily planning and reflection into a calm dark workspace—featuring daily target progress tracking, priority task management, personal journaling, a built-in focus countdown timer, weekly balance metrics, and an interactive monthly calendar.',
    highlights: [
      'Daily target progress tracker paired with priority tasks and quick-add controls.',
      'Built-in personal journal and live focus timer anchored directly in the workspace.',
      'Weekly completion summary and interactive monthly calendar with daily agenda.',
    ],
    inquiryTopic: 'App Development',
  },
  {
    id: 'keismartfarm',
    title: 'KeiSmartFarm',
    subtitle: 'Smart Agriculture IoT Dashboard',
    category: 'Agri-Tech',
    status: 'Live web app',
    role: 'Agri-Tech & Web Developer',
    domain: 'smartfarm-sable-six.vercel.app',
    liveUrl: 'https://smartfarm-sable-six.vercel.app/',
    previewUrl: '/assets/projects/smartfarm.jpg',
    previewAlt: 'KeiSmartFarm smart agriculture IoT dashboard sign-in and platform overview',
    summary:
      'Smart agriculture IoT dashboard for soil sensor monitoring, safe irrigation control, HST crop calendars, weather analysis, and Kei AI.',
    overview:
      'KeiSmartFarm connects field agriculture with modern web software—providing authenticated growers with soil sensor monitoring, safe irrigation controls, days-after-planting (HST) crop schedules, weather analysis, and the Kei AI agronomy assistant.',
    highlights: [
      'Real-time soil sensor monitoring paired with controlled irrigation workflows.',
      'Crop HST planting calendar and localized weather insights for seasonal planning.',
      'Authenticated access with Google/GitHub sign-in and the Kei AI agronomy assistant.',
    ],
    inquiryTopic: 'Agri-Tech Collaboration',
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
    previewUrl: '/assets/projects/cmta-quant.jpg',
    previewAlt: 'CMTA Quant real-time crypto market scanner, regime distribution, and analysis terminal',
    summary:
      'Real-time quantitative cryptocurrency scanner & terminal with BTC/ETH macro anchors, market breadth, sector rotation, AI analysis, and backtesting.',
    overview:
      'CMTA Quant organizes live Spot, USD-M, and Coin-M futures scanning alongside trend distribution, market breadth, crypto sector rotation, multi-timeframe conviction scoring, 5-stage AI analysis, and walk-forward backtesting inside one terminal.',
    highlights: [
      'Live multi-market scanner with BTC/ETH macro anchors, trend breadth, and sector rotation.',
      'Non-AI conviction engine paired with 5-stage AI analysis and order-flow context.',
      'Walk-forward backtesting and multi-timeframe chart tools in a single workspace.',
    ],
    inquiryTopic: 'App Development',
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
