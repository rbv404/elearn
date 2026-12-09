import { CourseCategory, SubscriptionPlanId } from '../types/lms';

export interface SubscriptionPlanMeta {
  id: SubscriptionPlanId;
  name: string;
  tagline: string;
  monthlyInr: number;
  yearlyInr: number;
  featured?: boolean;
  badge?: string;
  features: string[];
}

export const SUBSCRIPTION_PLANS: SubscriptionPlanMeta[] = [
  {
    id: 'free',
    name: 'Free Plan',
    tagline: 'Essential accessible learning at zero cost',
    monthlyInr: 0,
    yearlyInr: 0,
    features: [
      'Access to all Free LearnAble courses',
      'Basic student dashboard & progress bars',
      'Standard WCAG 2.2 accessibility themes & transcripts',
      'Individual YouTube lesson integration',
    ],
  },
  {
    id: 'student-plus',
    name: 'Student Plus',
    tagline: 'Expanded catalog & full credential tracking',
    monthlyInr: 499,
    yearlyInr: 4790,
    badge: 'Student Favorite',
    features: [
      'Expanded access to core programming & design courses',
      'Downloadable PDF study guides & resource packs',
      'Verified PDF & PNG certificates on completion',
      'Smart Study Planner & streak milestones',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    tagline: 'Full platform mastery with career roadmaps',
    monthlyInr: 999,
    yearlyInr: 9590,
    featured: true,
    badge: 'Most Popular',
    features: [
      'Full library across all 12+ categories & learning paths',
      'Structured career roadmaps & course comparisons',
      'Advanced learning analytics & priority Q&A support',
      'All premium downloadable resources & offline study packs',
    ],
  },
  {
    id: 'institution',
    name: 'Institution Plan',
    tagline: 'Built for universities, bootcamps & organizations',
    monthlyInr: 4999,
    yearlyInr: 47990,
    badge: 'Campus & Teams',
    features: [
      'Multiple student & instructor seat management',
      'Instructor course studio & publishing controls',
      'Organization-wide progress & compliance analytics',
      'Dedicated accessibility issue workflow & SLA support',
    ],
  },
];

export interface LearningPathMeta {
  id: string;
  title: string;
  description: string;
  estimatedWeeks: number;
  targetRole: string;
  courseIds: string[];
}

export const LEARNING_PATHS: LearningPathMeta[] = [
  {
    id: 'path-fullstack',
    title: 'Full Stack Developer',
    description: 'Master HTML/CSS/JS, React & TypeScript, Node.js REST APIs, and SQL databases.',
    estimatedWeeks: 14,
    targetRole: 'Full-Stack Web Engineer',
    courseIds: ['course-web-dev', 'course-css', 'course-react-ts', 'course-node-api', 'course-dbms'],
  },
  {
    id: 'path-python',
    title: 'Python Developer',
    description: 'Progress from core Python engineering through automation, NumPy, Pandas, and APIs.',
    estimatedWeeks: 10,
    targetRole: 'Python Software Engineer',
    courseIds: ['course-python-ds', 'course-dsa', 'course-dbms'],
  },
  {
    id: 'path-java',
    title: 'Java Developer',
    description: 'Build strong object-oriented Java foundations, algorithms, and relational database mastery.',
    estimatedWeeks: 12,
    targetRole: 'Backend Java Engineer',
    courseIds: ['course-java', 'course-dsa', 'course-dbms'],
  },
  {
    id: 'path-ai',
    title: 'AI Engineer',
    description: 'Understand neural networks, gradient descent, machine learning workflows, and cloud scale.',
    estimatedWeeks: 14,
    targetRole: 'Applied AI Engineer',
    courseIds: ['course-python-ds', 'course-ml', 'course-ai', 'course-cloud'],
  },
  {
    id: 'path-data',
    title: 'Data Analyst',
    description: 'Analyze datasets with SQL, Python Pandas, exploratory pipelines, and clear visual storytelling.',
    estimatedWeeks: 9,
    targetRole: 'Product & Business Data Analyst',
    courseIds: ['course-dbms', 'course-python-ds', 'course-communication'],
  },
  {
    id: 'path-cyber',
    title: 'Cyber Security Beginner',
    description: 'Build ethical security fundamentals, network defense, cloud security, and web protection.',
    estimatedWeeks: 10,
    targetRole: 'Junior Security Analyst',
    courseIds: ['course-cyber', 'course-cloud', 'course-web-dev'],
  },
];

export const EXPLORE_CATEGORIES: Array<{
  name: CourseCategory;
  shortDesc: string;
  iconKey: string;
}> = [
  { name: 'Web Development', shortDesc: 'HTML, CSS, React & full-stack apps', iconKey: 'code' },
  { name: 'Java Programming', shortDesc: 'OOP, JVM & enterprise systems', iconKey: 'coffee' },
  { name: 'Python Programming', shortDesc: 'Scripting, Pandas & automation', iconKey: 'terminal' },
  { name: 'Data Structures and Algorithms', shortDesc: 'Trees, graphs & interviews', iconKey: 'network' },
  { name: 'Artificial Intelligence', shortDesc: 'Neural nets & deep learning', iconKey: 'cpu' },
  { name: 'Machine Learning', shortDesc: 'Scikit-Learn & predictive models', iconKey: 'sparkles' },
  { name: 'Database Management', shortDesc: 'SQL, PostgreSQL & MongoDB', iconKey: 'database' },
  { name: 'Cyber Security', shortDesc: 'Ethical hacking & defense', iconKey: 'shield' },
  { name: 'Cloud Computing', shortDesc: 'AWS, Docker & Kubernetes', iconKey: 'cloud' },
  { name: 'UI/UX Design', shortDesc: 'Figma, systems & accessibility', iconKey: 'palette' },
  { name: 'Digital Marketing', shortDesc: 'SEO, content & analytics', iconKey: 'megaphone' },
  { name: 'Communication Skills', shortDesc: 'Speaking & executive clarity', iconKey: 'message' },
];
