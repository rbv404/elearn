import {
  AccessibilitySettings,
  Certificate,
  Course,
  CourseProgress,
  CourseReview,
  FeedbackReport,
  LessonNote,
  QnaPost,
  StudyPlannerState,
  UserAccount,
  UserSubscription,
} from '../types/lms';

const STORAGE_KEY = 'learnable_lms_state_v2';
const A11Y_STORAGE_KEY = 'learnable_a11y_settings_v3';

export interface PersistedUserData {
  enrollments: Record<string, CourseProgress>;
  wishlist: string[];
  cart: string[];
  certificates: Certificate[];
  notes: LessonNote[];
  subscription: UserSubscription;
  studyPlanner: StudyPlannerState;
}

export interface PersistedAppState {
  currentUserId: string | null;
  rememberedEmail: string;
  users: UserAccount[];
  userData: Record<string, PersistedUserData>;
  customCourses: Course[];
  courseOverrides: Record<string, Partial<Course>>;
  deletedCourseIds: string[];
  customReviews: Record<string, CourseReview[]>;
  qnaPosts: QnaPost[];
  feedbackReports: FeedbackReport[];
  categories: string[];
}

export const DEFAULT_ACCESSIBILITY_SETTINGS: AccessibilitySettings = {
  theme: 'light',
  fontScale: 100,
  lineSpacing: 'normal',
  dyslexiaFont: false,
  enhancedFocus: false,
  reducedMotion: false,
  simplifiedMode: false,
  lowBandwidthMode: false,
  autoOpenTranscript: true,
  autoCompleteOnVideoEnd: true,
  speechRate: 1,
};

export const DEMO_USERS: UserAccount[] = [
  {
    id: 'user-alex',
    name: 'Alex Rivera',
    email: 'alex.rivera@learnable.edu',
    password: 'LearnAble@2026',
    role: 'Frontend Engineer & Accessibility Advocate',
    roleType: 'student',
    status: 'active',
    avatarInitials: 'AR',
    createdAt: '2026-01-12T09:00:00.000Z',
  },
  {
    id: 'user-maya',
    name: 'Maya Chen',
    email: 'maya.chen@learnable.edu',
    password: 'LearnAble@2026',
    role: 'Product Designer',
    roleType: 'student',
    status: 'active',
    avatarInitials: 'MC',
    createdAt: '2026-02-18T14:30:00.000Z',
  },
  {
    id: 'user-instructor',
    name: 'Marcus Sterling',
    email: 'marcus.instructor@learnable.edu',
    password: 'LearnAble@2026',
    role: 'Lead Course Instructor',
    roleType: 'instructor',
    status: 'active',
    avatarInitials: 'MS',
    createdAt: '2026-01-05T08:00:00.000Z',
  },
  {
    id: 'user-admin',
    name: 'Sonia Patel',
    email: 'admin@learnable.edu',
    password: 'Admin@2026',
    role: 'Platform Accessibility Administrator',
    roleType: 'admin',
    status: 'active',
    avatarInitials: 'SP',
    createdAt: '2026-01-01T08:00:00.000Z',
  },
];

export const DEFAULT_CATEGORIES: string[] = [
  'Web Development',
  'Java Programming',
  'Python Programming',
  'Data Structures and Algorithms',
  'Artificial Intelligence',
  'Machine Learning',
  'Database Management',
  'Cyber Security',
  'Cloud Computing',
  'UI/UX Design',
  'Digital Marketing',
  'Communication Skills',
  'Accessibility & Inclusive Design',
];

function createDefaultStudyPlanner(isAlex: boolean): StudyPlannerState {
  return {
    dailyGoalMinutes: 45,
    remindersEnabled: true,
    streakDays: isAlex ? 7 : 1,
    weeklyMinutes: isAlex
      ? { Mon: 45, Tue: 60, Wed: 30, Thu: 55, Fri: 40, Sat: 75, Sun: 35 }
      : { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 },
    sessions: isAlex
      ? [
          { id: 'ss-1', day: 'Mon', topic: 'React useEffect & Cleanup Patterns', minutes: 45, completed: true },
          { id: 'ss-2', day: 'Wed', topic: 'TypeScript Union Types & Generics', minutes: 45, completed: false },
          { id: 'ss-3', day: 'Fri', topic: 'WCAG Keyboard Focus Audits', minutes: 30, completed: false },
        ]
      : [],
  };
}

export function createInitialUserData(userId: string): PersistedUserData {
  const defaultSub: UserSubscription = {
    planId: 'free',
    billing: 'monthly',
    status: 'active',
    startedAt: '2026-10-01T09:00:00.000Z',
    renewsAt: '2027-10-01T09:00:00.000Z',
    priceInr: 0,
  };

  if (userId === 'user-alex') {
    return {
      enrollments: {
        'course-accessibility': {
          courseId: 'course-accessibility',
          enrolledAt: '2026-10-05T10:15:00.000Z',
          completedLessonIds: [
            'a11y-1',
            'a11y-2',
            'a11y-3',
            'a11y-4',
            'a11y-5',
            'a11y-6',
            'a11y-7',
            'a11y-8',
          ],
          lastLessonId: 'a11y-8',
          quizScores: {
            'a11y-3': { score: 2, total: 2, passed: true, attemptedAt: '2026-10-10T11:20:00.000Z' },
            'a11y-8': { score: 1, total: 1, passed: true, attemptedAt: '2026-10-14T16:40:00.000Z' },
          },
          completedAt: '2026-10-14T16:45:00.000Z',
        },
        'course-react-ts': {
          courseId: 'course-react-ts',
          enrolledAt: '2026-11-02T09:00:00.000Z',
          completedLessonIds: ['react-1', 'react-2', 'react-3'],
          lastLessonId: 'react-4',
          quizScores: {
            'react-3': { score: 2, total: 2, passed: true, attemptedAt: '2026-11-04T15:00:00.000Z' },
          },
        },
        'course-java': {
          courseId: 'course-java',
          enrolledAt: '2026-12-01T09:00:00.000Z',
          completedLessonIds: [],
          lastLessonId: 'java-1',
          quizScores: {},
        },
      },
      wishlist: ['course-css', 'course-ux-figma'],
      cart: ['course-python-ds'],
      certificates: [
        {
          id: 'cert-alex-a11y',
          userId: 'user-alex',
          studentName: 'Alex Rivera',
          courseId: 'course-accessibility',
          courseTitle: 'Web Accessibility (WCAG 2.2) & Inclusive UI Masterclass',
          instructorName: 'Dr. Elena Vance',
          totalHours: 4.5,
          lessonCount: 8,
          issuedAt: '2026-10-14T16:45:00.000Z',
          verificationCode: 'LA-2026-A11Y-4910',
        },
      ],
      notes: [
        {
          id: 'note-seed-1',
          userId: 'user-alex',
          courseId: 'course-react-ts',
          lessonId: 'react-3',
          timestampLabel: '06:15',
          content: 'Always use functional state updates prev => prev + 1 when the next value depends on prior state.',
          createdAt: '2026-11-04T14:55:00.000Z',
        },
      ],
      subscription: {
        ...defaultSub,
        planId: 'student-plus',
        priceInr: 499,
      },
      studyPlanner: createDefaultStudyPlanner(true),
    };
  }

  return {
    enrollments: {},
    wishlist: ['course-accessibility'],
    cart: [],
    certificates: [],
    notes: [],
    subscription: defaultSub,
    studyPlanner: createDefaultStudyPlanner(false),
  };
}

export const INITIAL_QNA_POSTS: QnaPost[] = [
  {
    id: 'qna-1',
    courseId: 'course-react-ts',
    lessonId: 'react-3',
    authorName: 'Jordan Patel',
    authorRole: 'Student',
    title: 'When should I prefer useReducer over useState for form accessibility?',
    body: 'For multi-field accessible forms with field-level aria-invalid errors and async status announcements, does useReducer scale better than multiple useState hooks?',
    createdAt: '2026-11-12T10:20:00.000Z',
    likedByUserIds: ['user-alex'],
    replies: [
      {
        id: 'qna-1-r1',
        authorName: 'Marcus Sterling',
        authorRole: 'Instructor',
        body: 'Great question! Once 3+ related states transition together (values, validation errors, and polite live announcements), useReducer makes state transitions atomic and prevents stale UI announcements.',
        createdAt: '2026-11-12T13:05:00.000Z',
        likedByUserIds: ['user-alex'],
      },
    ],
  },
  {
    id: 'qna-2',
    courseId: 'course-accessibility',
    lessonId: 'a11y-3',
    authorName: 'Samira Al-Mansoor',
    authorRole: 'Student',
    title: 'Why not just add role="button" and onClick to a div?',
    body: 'I often see UI kits adding role="button" to div tags. What exact keyboard behaviors do we lose if we skip native <button>?',
    createdAt: '2026-11-15T08:45:00.000Z',
    likedByUserIds: [],
    replies: [
      {
        id: 'qna-2-r1',
        authorName: 'Dr. Elena Vance',
        authorRole: 'Instructor',
        body: 'Native <button> automatically gives you focusability (Tab), Space + Enter activation, disabled attribute semantics, and form submission integration without writing custom keydown handlers.',
        createdAt: '2026-11-15T09:15:00.000Z',
        likedByUserIds: [],
      },
    ],
  },
];

export const INITIAL_FEEDBACK_REPORTS: FeedbackReport[] = [
  {
    id: 'fb-1',
    userId: 'user-alex',
    authorName: 'Alex Rivera',
    category: 'accessibility-issue',
    courseId: 'course-css',
    title: 'Request higher contrast focus border on dark secondary buttons',
    description: 'During keyboard Tab walkthroughs on dark mode, secondary borders could use a thicker focus outline.',
    status: 'resolved',
    createdAt: '2026-11-28T11:10:00.000Z',
  },
  {
    id: 'fb-2',
    userId: 'user-maya',
    authorName: 'Maya Chen',
    category: 'suggestion',
    title: 'Add weekly study goal tracker on dashboard',
    description: 'Would love a daily target and study session checklist synced with my enrolled courses.',
    status: 'in-review',
    createdAt: '2026-12-03T15:20:00.000Z',
  },
];

export function createDefaultAppState(): PersistedAppState {
  const userData: Record<string, PersistedUserData> = {};
  for (const u of DEMO_USERS) {
    userData[u.id] = createInitialUserData(u.id);
  }
  return {
    currentUserId: 'user-alex',
    rememberedEmail: 'alex.rivera@learnable.edu',
    users: DEMO_USERS,
    userData,
    customCourses: [],
    courseOverrides: {},
    deletedCourseIds: [],
    customReviews: {},
    qnaPosts: INITIAL_QNA_POSTS,
    feedbackReports: INITIAL_FEEDBACK_REPORTS,
    categories: DEFAULT_CATEGORIES,
  };
}

export function loadAppState(): PersistedAppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultAppState();
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    if (!parsed || !Array.isArray(parsed.users) || !parsed.userData) {
      return createDefaultAppState();
    }
    return {
      currentUserId: parsed.currentUserId === undefined ? 'user-alex' : parsed.currentUserId,
      rememberedEmail: parsed.rememberedEmail || '',
      users: parsed.users.length > 0 ? parsed.users : DEMO_USERS,
      userData: parsed.userData,
      customCourses: Array.isArray(parsed.customCourses) ? parsed.customCourses : [],
      courseOverrides: parsed.courseOverrides || {},
      deletedCourseIds: Array.isArray(parsed.deletedCourseIds) ? parsed.deletedCourseIds : [],
      customReviews: parsed.customReviews || {},
      qnaPosts: Array.isArray(parsed.qnaPosts) ? parsed.qnaPosts : INITIAL_QNA_POSTS,
      feedbackReports: Array.isArray(parsed.feedbackReports)
        ? parsed.feedbackReports
        : INITIAL_FEEDBACK_REPORTS,
      categories: Array.isArray(parsed.categories) ? parsed.categories : DEFAULT_CATEGORIES,
    };
  } catch {
    return createDefaultAppState();
  }
}

export function saveAppState(state: PersistedAppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadAccessibilitySettings(): AccessibilitySettings {
  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return DEFAULT_ACCESSIBILITY_SETTINGS;
    return { ...DEFAULT_ACCESSIBILITY_SETTINGS, ...(JSON.parse(raw) as Partial<AccessibilitySettings>) };
  } catch {
    return DEFAULT_ACCESSIBILITY_SETTINGS;
  }
}

export function saveAccessibilitySettings(settings: AccessibilitySettings): void {
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearAllPersistedData(): PersistedAppState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  const fresh = createDefaultAppState();
  saveAppState(fresh);
  return fresh;
}
