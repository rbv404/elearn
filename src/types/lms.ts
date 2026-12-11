export type CourseCategory =
  | 'Web Development'
  | 'Java Programming'
  | 'Python Programming'
  | 'Data Structures and Algorithms'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Database Management'
  | 'Cyber Security'
  | 'Cloud Computing'
  | 'UI/UX Design'
  | 'Digital Marketing'
  | 'Communication Skills'
  | 'Accessibility & Inclusive Design';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'All Levels';

export type AccessibilityFeatureTag =
  | 'Closed Captions'
  | 'Full Transcript'
  | 'Keyboard Friendly'
  | 'Screen Reader Verified'
  | 'Audio Summary';

export interface TranscriptSegment {
  time: string;
  seconds: number;
  speaker?: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonResource {
  title: string;
  type: 'Article' | 'Cheatsheet' | 'Code' | 'Checklist' | 'PDF Guide';
  content: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  durationMinutes: number;
  youtubeId: string;
  youtubeUrl: string;
  creator: string;
  captionStatus?: string;
  isFreePreview?: boolean;
  summary: string;
  objectives: string[];
  transcript: TranscriptSegment[];
  quiz?: QuizQuestion[];
  resources?: LessonResource[];
}

export interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Instructor {
  name: string;
  title: string;
  bio: string;
  avatarInitials: string;
  avatarColor: string;
  avatarUrl?: string;
  rating: number;
  studentsCount: number;
  coursesCount: number;
}

export interface CourseReview {
  id: string;
  authorName: string;
  authorRole?: string;
  rating: number;
  createdAt: string;
  comment: string;
  helpfulCount: number;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  language: string;
  lastUpdated: string;
  price: number;
  originalPrice: number;
  isFree?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  isTrending?: boolean;
  isAccessibilityCertified: boolean;
  isPublished?: boolean;
  createdByUserId?: string;
  rating: number;
  reviewCount: number;
  studentsEnrolled: number;
  totalHours: number;
  thumbnailUrl: string;
  thumbnailAccent: string;
  thumbnailSecondary: string;
  accessibilityFeatures: AccessibilityFeatureTag[];
  whatYouWillLearn: string[];
  requirements: string[];
  instructor: Instructor;
  sections: Section[];
  reviews: CourseReview[];
}

export type UserRoleType = 'student' | 'instructor' | 'admin';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
  roleType: UserRoleType;
  status: 'active' | 'suspended';
  avatarInitials: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface QuizResult {
  score: number;
  total: number;
  passed: boolean;
  attemptedAt: string;
}

export interface CourseProgress {
  courseId: string;
  enrolledAt: string;
  completedLessonIds: string[];
  lastLessonId?: string;
  quizScores: Record<string, QuizResult>;
  completedAt?: string;
}

export interface LessonNote {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  timestampLabel: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

export interface QnaReply {
  id: string;
  authorName: string;
  authorRole: string;
  body: string;
  createdAt: string;
  likedByUserIds?: string[];
}

export interface QnaPost {
  id: string;
  courseId: string;
  lessonId: string;
  authorName: string;
  authorRole: string;
  title: string;
  body: string;
  createdAt: string;
  likedByUserIds?: string[];
  replies: QnaReply[];
}

export interface Certificate {
  id: string;
  userId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  instructorName: string;
  totalHours: number;
  lessonCount: number;
  issuedAt: string;
  verificationCode: string;
}

export type SubscriptionPlanId = 'free' | 'student-plus' | 'premium' | 'institution';
export type SubscriptionBilling = 'monthly' | 'yearly';

export interface UserSubscription {
  planId: SubscriptionPlanId;
  billing: SubscriptionBilling;
  status: 'active' | 'cancelled';
  startedAt: string;
  renewsAt: string;
  priceInr: number;
}

export type FeedbackCategory =
  | 'course-review'
  | 'instructor-review'
  | 'suggestion'
  | 'accessibility-issue'
  | 'technical-issue'
  | 'platform-feedback';

export interface FeedbackReport {
  id: string;
  userId: string;
  authorName: string;
  category: FeedbackCategory;
  courseId?: string;
  rating?: number;
  title: string;
  description: string;
  status: 'open' | 'in-review' | 'resolved';
  createdAt: string;
}

export interface StudySession {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  topic: string;
  minutes: number;
  completed: boolean;
}

export interface StudyPlannerState {
  dailyGoalMinutes: number;
  remindersEnabled: boolean;
  streakDays: number;
  weeklyMinutes: Record<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun', number>;
  sessions: StudySession[];
}

export type AccessibilityTheme = 'dark' | 'light' | 'high-contrast' | 'dyslexia-warm';

export interface AccessibilitySettings {
  theme: AccessibilityTheme;
  fontScale: 90 | 100 | 115 | 130 | 145;
  lineSpacing: 'compact' | 'normal' | 'relaxed' | 'spacious';
  dyslexiaFont: boolean;
  enhancedFocus: boolean;
  reducedMotion: boolean;
  simplifiedMode: boolean;
  lowBandwidthMode: boolean;
  autoOpenTranscript: boolean;
  autoCompleteOnVideoEnd: boolean;
  speechRate: 0.85 | 1 | 1.25;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning';
}
