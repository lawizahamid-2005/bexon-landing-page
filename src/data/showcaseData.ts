import { IMAGES } from './bexonData';

export interface DemoCardItem {
  id: string;
  label: string;
  title: string;
  headline: string;
  isNew?: boolean;
  comingSoon?: boolean;
  isRtl?: boolean;
  accent: string;
  darkHero: boolean;
  image: string;
}

export interface InnerPagePreviewItem {
  label: string;
  to: string;
  category: string;
  headline: string;
  darkHeader?: boolean;
  image: string;
}

export interface KeyFeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface ShowcaseTestimonial {
  name: string;
  role: string;
  initials: string;
  quote: string;
}

export const HERO_FEATURE_HIGHLIGHTS = [
  { id: 'fast', title: 'Fast load', subtitle: 'performance' },
  { id: 'clean', title: 'Fresh & clean', subtitle: 'design' },
  { id: 'support', title: 'Quick & friendly', subtitle: 'support' },
  { id: 'rtl', title: 'RTL Language', subtitle: 'Support' },
];

export const MARQUEE_PHRASES = [
  'SUCCESS AND IMPACT',
  'FOUNDERS AND VISION',
  'GROWTH AND IMPACT',
  'TEAM AND VALUES',
  'INNOVATION AND FUTURE',
];

export const HOMEPAGE_DEMOS: DemoCardItem[] = [
  {
    id: '01',
    label: 'Homepage - 01',
    title: 'Corporate Strategy & Advisory',
    headline: 'Driving Excellence Through Evolution and Trust',
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.hero,
  },
  {
    id: '02',
    label: 'Homepage - 02',
    title: 'Financial & Capital Markets',
    headline: 'Building Resilient Growth Across Global Markets',
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.projectFintech,
  },
  {
    id: '03',
    label: 'Homepage - 03',
    title: 'Enterprise Operations Studio',
    headline: 'Smart Solutions for Modern Corporate Leadership',
    accent: '#1E8A8A',
    darkHero: false,
    image: IMAGES.about,
  },
  {
    id: '04',
    label: 'Homepage - 04',
    title: 'Industrial & ESG Consulting',
    headline: 'Sustainable Transformation Engineered for Scale',
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.projectEsg,
  },
  {
    id: '05',
    label: 'Homepage - 05',
    title: 'Executive Agency & Brand',
    headline: 'Strategic Advisory Backed by Audited Data',
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.blogBrief,
  },
  {
    id: '06',
    label: 'Homepage - 06',
    title: 'Global Business Consultancy',
    headline: 'Empowering Organizations With Clear Strategy',
    accent: '#1E8A8A',
    darkHero: false,
    image: IMAGES.about,
  },
  {
    id: '07',
    label: 'Homepage - 07',
    title: 'Digital & Cloud Transformation',
    headline: 'Delivering Trusted Enterprise Solutions',
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.projectFintech,
  },
  {
    id: '08',
    label: 'Homepage - 08',
    title: 'Modern Corporate Hub',
    headline: 'Shaping the Future of Smart Business',
    isNew: true,
    accent: '#1E8A8A',
    darkHero: false,
    image: IMAGES.hero,
  },
  {
    id: '09',
    label: 'Homepage - 09',
    title: 'Institutional Investment Group',
    headline: 'Empowering Your Global Business Growth',
    isNew: true,
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.projectEsg,
  },
  {
    id: '10',
    label: 'Homepage - 10',
    title: 'Supply Chain & Logistics Advisory',
    headline: 'Precision Operations Across Every Region',
    isNew: true,
    accent: '#1E8A8A',
    darkHero: false,
    image: IMAGES.about,
  },
  {
    id: '11',
    label: 'Homepage - 11',
    title: 'Executive Leadership Network',
    headline: 'Leading With Clarity, Governance & Speed',
    isNew: true,
    accent: '#1E8A8A',
    darkHero: false,
    image: IMAGES.blogBrief,
  },
  {
    id: 'rtl',
    label: 'RTL - Demo',
    title: 'Arabic / Hebrew RTL Corporate Layout',
    headline: 'تطوير التميز المؤسسي عبر الابتكار والثقة',
    isNew: true,
    isRtl: true,
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.hero,
  },
  {
    id: '12',
    label: 'Homepage - 12',
    title: 'Coming Soon Demo 12',
    headline: 'Upcoming Industry Demo',
    comingSoon: true,
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.hero,
  },
  {
    id: '13',
    label: 'Homepage - 13',
    title: 'Coming Soon Demo 13',
    headline: 'Upcoming Industry Demo',
    comingSoon: true,
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.hero,
  },
  {
    id: '14',
    label: 'Homepage - 14',
    title: 'Coming Soon Demo 14',
    headline: 'Upcoming Industry Demo',
    comingSoon: true,
    accent: '#1E8A8A',
    darkHero: true,
    image: IMAGES.hero,
  },
];

export const INNER_PAGE_PREVIEWS: InnerPagePreviewItem[] = [
  {
    label: 'About Us',
    to: '/about',
    category: 'Company Profile',
    headline: 'An advisory firm built for operators',
    image: IMAGES.about,
  },
  {
    label: 'Our Services',
    to: '/services',
    category: 'Capabilities',
    headline: 'Solutions That Drive Sustainable Growth',
    darkHeader: true,
    image: IMAGES.hero,
  },
  {
    label: 'Portfolio Grid',
    to: '/projects',
    category: 'Case Studies',
    headline: 'Breaking Boundaries, Building Dreams',
    image: IMAGES.projectFintech,
  },
  {
    label: 'Service Details',
    to: '/services/business-strategy-development',
    category: 'Practice Brief',
    headline: 'Business Strategy Development',
    darkHeader: true,
    image: IMAGES.projectEsg,
  },
  {
    label: 'Project Details',
    to: '/projects/nordic-wealth-digital-core',
    category: 'Impact Report',
    headline: 'Core Banking Platform Consolidation',
    image: IMAGES.projectFintech,
  },
  {
    label: 'Blog & Insights',
    to: '/insights',
    category: 'Journal',
    headline: 'Executive Strategies & Insights',
    image: IMAGES.blogBrief,
  },
  {
    label: 'Contact & Offices',
    to: '/contact',
    category: 'Global Desks',
    headline: 'Schedule an Executive Discovery Call',
    darkHeader: true,
    image: IMAGES.hero,
  },
  {
    label: 'Pricing & Retainers',
    to: '/services',
    category: 'Advisory Plans',
    headline: 'Flexible Advisory Retainers',
    image: IMAGES.about,
  },
];

export const KEY_FEATURES: KeyFeatureItem[] = [
  {
    id: 'support',
    title: 'Friendly support',
    description:
      'Our goal is customer satisfaction. For any query, contact Theme Junction',
  },
  {
    id: 'updates',
    title: 'Lifetime updates',
    description:
      'You will get lifetime updates to the theme. Updates may include various.',
  },
  {
    id: 'colors',
    title: 'Colors board',
    description:
      'Feel free to rearrange entire color palette, whether static or gradient colors.',
  },
  {
    id: 'customize',
    title: 'Template customize',
    description:
      'Our template provides the flexibility to customize various elements with ease.',
  },
  {
    id: 'seo',
    title: 'SEO friendly',
    description:
      'Get more visitors making your website content fully visible to search engines.',
  },
  {
    id: 'fonts',
    title: 'Font management',
    description:
      'You customize the font style with Google Webfont, Typekit, Dafont, Myfont.',
  },
  {
    id: 'browsers',
    title: 'Browsers support',
    description:
      'Template support major browsers and will behave identically on Google Chrome.',
  },
  {
    id: 'performance',
    title: 'Fast performance',
    description:
      'Theme Junction is using the best coding practices and top quality code ensure.',
  },
];

export const SHOWCASE_TESTIMONIALS: ShowcaseTestimonial[] = [
  {
    name: 'Marvin McKinney',
    role: 'Customer',
    initials: 'MM',
    quote:
      '“Taylor is a professional designer really helps my business by providing value to my business . Taylor is a professional Designer he helps”',
  },
  {
    name: 'Flawlessmediani',
    role: 'Customer',
    initials: 'FL',
    quote:
      '“Their willingness to reach out and resolve the issues I had originally was exceptional really helps my business by providing value to my business.”',
  },
  {
    name: 'Developeromar01',
    role: 'Customer',
    initials: 'DO',
    quote:
      '“I recently bought the theme, and it’s The design and resolve the issues I had originally functionality design is top-notch. Highly recommend!”',
  },
  {
    name: 'Kniiskweiaddo1',
    role: 'Customer',
    initials: 'KN',
    quote:
      '“Very good support. They help me the settings. Taylor is a professional Designer Overall a very good template and quality support.”',
  },
  {
    name: 'Kingprime',
    role: 'Customer',
    initials: 'KP',
    quote:
      '“Awesome customer highly recommended Designer really helps providing value to my business. Taylor is a professional Designer he really helps”',
  },
  {
    name: 'Aartirawat7',
    role: 'Customer',
    initials: 'AA',
    quote:
      '“Great quality, even better support team. Highly illingness to reach out and resolve the support issues I had originally was recommend!”',
  },
];
