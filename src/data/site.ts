export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export interface ExamCategory {
  slug: string;
  name: string;
  examCount: number;
  description: string;
}

export interface ExamItem {
  slug: string;
  name: string;
  categorySlug: string;
  tagline: string;
  users: string;
}

export interface TestSeries {
  slug: string;
  name: string;
  examSlug: string;
  totalTests: number;
  freeTests: number;
  users: string;
  languages: string[];
  highlights: string[];
  mockExam?: 'NEET' | 'JEE Main' | 'CUET';
}

export interface LiveClass {
  id: string;
  title: string;
  exam: string;
  teacher: string;
  startTime: string;
  isFree: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Exams', path: '/exams' },
  { label: 'SuperCoaching', path: '/super-coaching' },
  { label: 'Live Classes', path: '/live-classes' },
  { label: 'Test Series', path: '/test-series' },
  { label: 'Previous Year Papers', path: '/previous-year-papers' },
  { label: 'Books', path: '/books' },
  { label: 'Pass', path: '/pass' },
  {
    label: 'More',
    path: '#',
    children: [
      { label: 'Rank Predictor', path: '/rank-predictor' },
      { label: 'IAS Preparation', path: '/ias-preparation' },
      { label: 'Practice', path: '/practice' },
      { label: 'Study Notes', path: '/study-notes' },
      { label: 'GK & Current Affairs', path: '/gk-current-affairs' },
      { label: 'Doubts', path: '/doubts' },
      { label: 'Free Quizzes', path: '/free-quizzes' },
      { label: 'Refer & Earn', path: '/refer-and-earn' },
      { label: 'Our Selections', path: '/our-selections' },
      { label: 'Careers', path: '/careers' },
      { label: 'Blog', path: '/blog' },
    ],
  },
];

export const EXAM_CATEGORIES: ExamCategory[] = [
  { slug: 'ssc', name: 'SSC Exams', examCount: 31, description: 'SSC CGL, CHSL, MTS, GD & more' },
  { slug: 'banking', name: 'Banking Exams', examCount: 80, description: 'IBPS, SBI, RBI & more' },
  { slug: 'teaching', name: 'Teaching Exams', examCount: 168, description: 'CTET, UGC NET, REET & more' },
  { slug: 'civil-services', name: 'Civil Services', examCount: 27, description: 'UPSC, State PCS & more' },
  { slug: 'railways', name: 'Railways Exams', examCount: 33, description: 'RRB NTPC, Group D, ALP & more' },
  { slug: 'engineering', name: 'Engineering Recruitment', examCount: 288, description: 'SSC JE, AE/JE & more' },
  { slug: 'defence', name: 'Defence Exams', examCount: 75, description: 'NDA, CDS, AFCAT & more' },
  { slug: 'state-govt', name: 'State Govt. Exams', examCount: 678, description: 'State-level recruitments' },
  { slug: 'police', name: 'Police Exams', examCount: 91, description: 'Delhi Police, UP Police & more' },
  { slug: 'insurance', name: 'Insurance Exams', examCount: 24, description: 'LIC, NIACL & more' },
  { slug: 'nursing', name: 'Nursing Exams', examCount: 68, description: 'AIIMS, ESIC & more' },
  { slug: 'pg-entrance', name: 'PG Entrance Exams', examCount: 3, description: 'GATE, CSIR NET & more' },
  { slug: 'campus-placement', name: 'Campus Placement', examCount: 12, description: 'Aptitude & placement prep' },
  { slug: 'mba-entrance', name: 'MBA Entrance', examCount: 5, description: 'CAT, XAT, SNAP & more' },
  { slug: 'cuet-ug', name: 'CUET & UG Entrance', examCount: 20, description: 'CUET, JEE, NEET & more' },
];

export const EXAMS: ExamItem[] = [
  { slug: 'ssc-cgl', name: 'SSC CGL', categorySlug: 'ssc', tagline: 'Combined Graduate Level', users: '2.1M' },
  { slug: 'ssc-chsl', name: 'SSC CHSL', categorySlug: 'ssc', tagline: 'Combined Higher Secondary', users: '1.4M' },
  { slug: 'ssc-gd', name: 'SSC GD Constable', categorySlug: 'ssc', tagline: 'General Duty Constable', users: '890k' },
  { slug: 'ssc-mts', name: 'SSC MTS', categorySlug: 'ssc', tagline: 'Multi Tasking Staff', users: '620k' },
  { slug: 'ibps-po', name: 'IBPS PO', categorySlug: 'banking', tagline: 'Probationary Officer', users: '1.1M' },
  { slug: 'sbi-clerk', name: 'SBI Clerk', categorySlug: 'banking', tagline: 'Clerk Prelims + Mains', users: '980k' },
  { slug: 'rbi-assistant', name: 'RBI Assistant', categorySlug: 'banking', tagline: 'Reserve Bank Assistant', users: '450k' },
  { slug: 'rrb-group-d', name: 'RRB Group D', categorySlug: 'railways', tagline: 'Railway Group D 2026', users: '1.6M' },
  { slug: 'rrb-ntpc', name: 'RRB NTPC', categorySlug: 'railways', tagline: 'Non-Technical Popular Categories', users: '1.2M' },
  { slug: 'ctet', name: 'CTET', categorySlug: 'teaching', tagline: 'Central Teacher Eligibility', users: '720k' },
  { slug: 'ugc-net', name: 'UGC NET', categorySlug: 'teaching', tagline: 'NET/JRF Paper 1 & 2', users: '540k' },
  { slug: 'upsc-cse', name: 'UPSC Civil Services', categorySlug: 'civil-services', tagline: 'IAS/IPS/IFS Prelims & Mains', users: '890k' },
  { slug: 'nda', name: 'NDA', categorySlug: 'defence', tagline: 'National Defence Academy', users: '380k' },
  { slug: 'neet', name: 'NEET', categorySlug: 'cuet-ug', tagline: 'Medical entrance · 180 Q', users: '870k' },
  { slug: 'jee-main', name: 'JEE Main', categorySlug: 'cuet-ug', tagline: 'Engineering entrance · PCM', users: '1.6M' },
  { slug: 'cuet', name: 'CUET', categorySlug: 'cuet-ug', tagline: 'Common University Entrance Test', users: '580k' },
];

export const TEST_SERIES: TestSeries[] = [
  {
    slug: 'rrb-group-d-mock-test-series-2026',
    name: 'RRB Group D Mock Test Series 2026',
    examSlug: 'rrb-group-d',
    totalTests: 1720,
    freeTests: 7,
    users: '1116k',
    languages: ['English', 'Hindi', 'Bengali', 'Marathi', 'Tamil'],
    highlights: ['3 Live Tests', '30 Full Tests', '60 Sectional Tests', '+1627 more'],
    mockExam: 'CUET',
  },
  {
    slug: 'ssc-cgl-mock-test-series-2026',
    name: 'SSC CGL Mock Test Series 2026',
    examSlug: 'ssc-cgl',
    totalTests: 2344,
    freeTests: 143,
    users: '1701k',
    languages: ['English', 'Hindi'],
    highlights: ['1 Live Test', '22 Tricky Quant', '139 PYQ Live Tests', '+2182 more'],
    mockExam: 'JEE Main',
  },
  {
    slug: 'sbi-clerk-mock-test-series-2026',
    name: 'SBI Clerk Mock Test Series 2026',
    examSlug: 'sbi-clerk',
    totalTests: 280,
    freeTests: 3,
    users: '257k',
    languages: ['English', 'Hindi'],
    highlights: ['21 Full Tests (Prelims)', '34 Reasoning', '39 Numerical Ability', '+186 more'],
    mockExam: 'CUET',
  },
  {
    slug: 'ibps-po-mock-test-series-2026',
    name: 'IBPS PO Mock Test Series 2026',
    examSlug: 'ibps-po',
    totalTests: 404,
    freeTests: 6,
    users: '142k',
    languages: ['English', 'Hindi'],
    highlights: ['1 Mega Live Test', '26 Full Tests', '43 Reasoning', '+334 more'],
    mockExam: 'JEE Main',
  },
  {
    slug: 'neet-mock-test-series-2026',
    name: 'NEET Mock Test Series 2026',
    examSlug: 'neet',
    totalTests: 120,
    freeTests: 5,
    users: '870k',
    languages: ['English', 'Hindi'],
    highlights: ['10 Full Tests', '30 Sectional Tests', 'AI Analysis', '+80 more'],
    mockExam: 'NEET',
  },
];

export const LIVE_CLASSES: LiveClass[] = [
  { id: '1', title: 'UGC NET June 2026 | Paper 1 Theory', exam: 'UGC NET', teacher: 'Keshari Pathak Sir', startTime: 'Today, 11:00 AM', isFree: true },
  { id: '2', title: 'SSC CGL 2026: Final Selection Live Batch', exam: 'SSC CGL', teacher: 'Testbook Team', startTime: 'Live Now', isFree: true },
  { id: '3', title: 'RRB Group D अभियान 2.0 Live Course', exam: 'RRB Group D', teacher: 'Testbook Team', startTime: 'Today, 6:00 PM', isFree: true },
  { id: '4', title: 'CTET Paper 1 & 2 Complete Course', exam: 'CTET', teacher: 'Aditi Ma\'am', startTime: 'Tomorrow, 10:30 AM', isFree: true },
];

export const BLOG_POSTS: BlogPost[] = [
  { slug: 'rrb-group-d-result-2026', title: 'RRB Group D Result 2026 — Expected Date & Steps', category: 'Trending', date: 'Jul 4, 2026', excerpt: 'Everything you need to know about checking your RRB Group D result.' },
  { slug: 'ssc-cgl-strategy', title: 'SSC CGL 2026: 90-Day Study Plan', category: 'SSC', date: 'Jul 2, 2026', excerpt: 'A structured plan to cover Tier I and Tier II effectively.' },
  { slug: 'ibps-po-notification', title: 'IBPS PO Notification 2026 — Eligibility & Dates', category: 'Banking', date: 'Jun 28, 2026', excerpt: 'Key dates, vacancy details, and how to apply online.' },
  { slug: 'upsc-prelims-tips', title: 'UPSC Prelims 2026: Last-Month Revision Tips', category: 'UPSC', date: 'Jun 25, 2026', excerpt: 'Focus areas and mock test strategy for the final stretch.' },
];

export const MCQ_TOPICS = [
  'Research Methodology', 'Computer Graphics', 'Statistics', 'Software Engineering',
  'Economics', 'Geography', 'Chemistry', 'Biology', 'Constitution of India',
];

export const STATS = {
  students: '8.6+ Crore',
  selections: '4+ Lacs',
  testsAttempted: '242+ Crore',
  classesAttended: '5.5+ Crore',
};

export function getCategory(slug: string) {
  return EXAM_CATEGORIES.find((c) => c.slug === slug);
}

export function getExam(slug: string) {
  return EXAMS.find((e) => e.slug === slug);
}

export function getExamsByCategory(categorySlug: string) {
  return EXAMS.filter((e) => e.categorySlug === categorySlug);
}

export function getTestSeries(slug: string) {
  return TEST_SERIES.find((t) => t.slug === slug);
}

export function getTestSeriesByExam(examSlug: string) {
  return TEST_SERIES.filter((t) => t.examSlug === examSlug);
}

export function slugToMockExam(slug: string): 'NEET' | 'JEE Main' | 'CUET' | null {
  const series = getTestSeries(slug);
  if (series?.mockExam) return series.mockExam;
  const exam = getExam(slug);
  if (exam?.slug === 'neet') return 'NEET';
  if (exam?.slug === 'jee-main') return 'JEE Main';
  if (exam?.slug === 'cuet') return 'CUET';
  return null;
}
