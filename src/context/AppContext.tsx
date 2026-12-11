import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { COURSES, getAllLessonsForCourse } from '../data/courses';
import { SUBSCRIPTION_PLANS } from '../data/plansAndPaths';
import {
  Certificate,
  Course,
  CourseProgress,
  CourseReview,
  FeedbackCategory,
  FeedbackReport,
  LessonNote,
  QnaPost,
  StudySession,
  SubscriptionBilling,
  SubscriptionPlanId,
  ToastMessage,
  UserAccount,
  UserRoleType,
  UserSubscription,
} from '../types/lms';
import {
  clearAllPersistedData,
  createInitialUserData,
  loadAppState,
  PersistedAppState,
  PersistedUserData,
  saveAppState,
} from '../utils/storage';
import { useAccessibility } from './AccessibilityContext';

interface SignUpPayload {
  name: string;
  email: string;
  password: string;
  role?: string;
}

interface NewCoursePayload {
  title: string;
  subtitle: string;
  description: string;
  category: Course['category'];
  level: Course['level'];
  price: number;
  thumbnailUrl?: string;
  sections: Course['sections'];
}

interface AppContextValue {
  courses: Course[];
  allCoursesIncludingDrafts: Course[];
  categories: string[];
  currentUser: UserAccount | null;
  isAuthenticated: boolean;
  rememberedEmail: string;
  users: UserAccount[];
  enrollments: Record<string, CourseProgress>;
  wishlist: string[];
  cart: string[];
  certificates: Certificate[];
  notes: LessonNote[];
  qnaPosts: QnaPost[];
  feedbackReports: FeedbackReport[];
  subscription: UserSubscription;
  studyPlanner: PersistedUserData['studyPlanner'];
  totalEnrollmentsCount: number;
  toasts: ToastMessage[];
  newlyEarnedCertificate: Certificate | null;
  dismissToast: (id: string) => void;
  clearNewCertificateModal: () => void;
  pushToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  isEnrolled: (courseId: string) => boolean;
  isInWishlist: (courseId: string) => boolean;
  isInCart: (courseId: string) => boolean;
  getCourseProgressPercent: (courseId: string) => number;
  getCertificateForCourse: (courseId: string) => Certificate | undefined;
  getCourseReviews: (course: Course) => CourseReview[];
  enrollCourse: (courseId: string) => void;
  unenrollCourse: (courseId: string) => void;
  resetCourseProgress: (courseId: string) => void;
  toggleWishlist: (courseId: string) => void;
  addToCart: (courseId: string) => void;
  removeFromCart: (courseId: string) => void;
  checkoutCart: (promoCode?: string) => { enrolledCount: number; discountApplied: boolean };
  toggleLessonComplete: (courseId: string, lessonId: string, forceState?: boolean) => void;
  setLastAccessedLesson: (courseId: string, lessonId: string) => void;
  recordQuizResult: (courseId: string, lessonId: string, score: number, total: number) => void;
  addNote: (courseId: string, lessonId: string, timestampLabel: string, content: string) => void;
  editNote: (noteId: string, timestampLabel: string, content: string) => void;
  deleteNote: (noteId: string) => void;
  addQnaPost: (courseId: string, lessonId: string, title: string, body: string) => void;
  addQnaReply: (postId: string, body: string) => void;
  toggleLikeQnaPost: (postId: string) => void;
  toggleLikeQnaReply: (postId: string, replyId: string) => void;
  addCourseReview: (courseId: string, rating: number, comment: string) => void;
  submitFeedback: (payload: {
    category: FeedbackCategory;
    title: string;
    description: string;
    courseId?: string;
    rating?: number;
  }) => void;
  loginWithCredentials: (
    email: string,
    password: string,
    rememberMe?: boolean
  ) => { ok: boolean; error?: string };
  logout: () => void;
  recoverPassword: (email: string, newPassword: string) => { ok: boolean; error?: string };
  changePassword: (currentPassword: string, newPassword: string) => { ok: boolean; error?: string };
  switchUser: (userId: string) => void;
  signUpUser: (payload: SignUpPayload) => { ok: boolean; error?: string };
  updateCurrentUserProfile: (name: string, role: string) => void;
  subscribeToPlan: (planId: SubscriptionPlanId, billing: SubscriptionBilling) => void;
  cancelSubscription: () => void;
  updateDailyGoal: (minutes: number) => void;
  toggleStudyReminders: () => void;
  addStudySession: (day: StudySession['day'], topic: string, minutes: number) => void;
  toggleStudySessionComplete: (sessionId: string) => void;
  deleteStudySession: (sessionId: string) => void;
  createInstructorCourse: (payload: NewCoursePayload) => Course | null;
  updateInstructorCourse: (courseId: string, updates: Partial<Course>) => boolean;
  deleteInstructorCourse: (courseId: string) => boolean;
  toggleCoursePublished: (courseId: string) => boolean;
  adminUpdateUserRole: (userId: string, roleType: UserRoleType) => boolean;
  adminToggleUserStatus: (userId: string) => boolean;
  adminAddCategory: (categoryName: string) => boolean;
  adminDeleteCategory: (categoryName: string) => boolean;
  adminUpdateFeedbackStatus: (feedbackId: string, status: FeedbackReport['status']) => boolean;
  verifyCertificateCode: (code: string) => Certificate | undefined;
  getCertificateById: (certificateId: string) => Certificate | undefined;
  resetDemoWorkspace: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function generateVerificationCode(courseId: string): string {
  const tag = courseId.replace('course-', '').toUpperCase().slice(0, 4);
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `LA-2026-${tag}-${digits}`;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { announce } = useAccessibility();
  const [state, setState] = useState<PersistedAppState>(() => loadAppState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [newlyEarnedCertificate, setNewlyEarnedCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      announce(description ? `${title}. ${description}` : title);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4800);
    },
    [announce]
  );

  const currentUser = useMemo(() => {
    if (!state.currentUserId) return null;
    return state.users.find((u) => u.id === state.currentUserId) || null;
  }, [state.currentUserId, state.users]);

  const isAuthenticated = Boolean(currentUser);

  const activeUserData: PersistedUserData = useMemo(() => {
    if (!currentUser) return createInitialUserData('guest');
    return state.userData[currentUser.id] || createInitialUserData(currentUser.id);
  }, [currentUser, state.userData]);

  const allCoursesIncludingDrafts = useMemo(() => {
    const merged = [...COURSES, ...state.customCourses]
      .filter((c) => !state.deletedCourseIds.includes(c.id))
      .map((c) => ({ ...c, ...(state.courseOverrides[c.id] || {}) }));
    return merged;
  }, [state.courseOverrides, state.customCourses, state.deletedCourseIds]);

  const courses = useMemo(
    () => allCoursesIncludingDrafts.filter((c) => c.isPublished !== false),
    [allCoursesIncludingDrafts]
  );

  const totalEnrollmentsCount = useMemo(() => {
    return Object.values(state.userData).reduce(
      (sum, ud) => sum + Object.keys(ud.enrollments || {}).length,
      0
    );
  }, [state.userData]);

  const updateActiveUserData = useCallback(
    (updater: (prev: PersistedUserData, user: UserAccount) => PersistedUserData) => {
      setState((prev) => {
        if (!prev.currentUserId) return prev;
        const user = prev.users.find((u) => u.id === prev.currentUserId);
        if (!user) return prev;
        const currentData = prev.userData[user.id] || createInitialUserData(user.id);
        const updatedData = updater(currentData, user);
        return {
          ...prev,
          userData: {
            ...prev.userData,
            [user.id]: updatedData,
          },
        };
      });
    },
    []
  );

  const findCourse = useCallback(
    (courseId: string) => allCoursesIncludingDrafts.find((c) => c.id === courseId),
    [allCoursesIncludingDrafts]
  );

  const isEnrolled = useCallback(
    (courseId: string) => Boolean(activeUserData.enrollments[courseId]),
    [activeUserData.enrollments]
  );

  const isInWishlist = useCallback(
    (courseId: string) => activeUserData.wishlist.includes(courseId),
    [activeUserData.wishlist]
  );

  const isInCart = useCallback(
    (courseId: string) => activeUserData.cart.includes(courseId),
    [activeUserData.cart]
  );

  const getCourseProgressPercent = useCallback(
    (courseId: string) => {
      const progress = activeUserData.enrollments[courseId];
      const course = findCourse(courseId);
      if (!progress || !course) return 0;
      const total = getAllLessonsForCourse(course).length;
      if (total === 0) return 0;
      return Math.round((progress.completedLessonIds.length / total) * 100);
    },
    [activeUserData.enrollments, findCourse]
  );

  const getCertificateForCourse = useCallback(
    (courseId: string) => activeUserData.certificates.find((c) => c.courseId === courseId),
    [activeUserData.certificates]
  );

  const getCourseReviews = useCallback(
    (course: Course) => {
      const custom = state.customReviews[course.id] || [];
      return [...custom, ...course.reviews];
    },
    [state.customReviews]
  );

  const requireSignedIn = useCallback((): boolean => {
    if (!currentUser) {
      pushToast('Please sign in first', 'Log in or create an account to save your learning progress.', 'warning');
      return false;
    }
    return true;
  }, [currentUser, pushToast]);

  const enrollCourse = useCallback(
    (courseId: string) => {
      if (!requireSignedIn()) return;
      const course = findCourse(courseId);
      if (!course) return;
      const firstLesson = getAllLessonsForCourse(course)[0];

      updateActiveUserData((prev) => {
        if (prev.enrollments[courseId]) return prev;
        return {
          ...prev,
          enrollments: {
            ...prev.enrollments,
            [courseId]: {
              courseId,
              enrolledAt: new Date().toISOString(),
              completedLessonIds: [],
              lastLessonId: firstLesson?.id,
              quizScores: {},
            },
          },
          cart: prev.cart.filter((id) => id !== courseId),
        };
      });
      pushToast(`Enrolled in ${course.title}`, 'Full course lessons, transcripts, and certificates unlocked.');
    },
    [findCourse, pushToast, requireSignedIn, updateActiveUserData]
  );

  const unenrollCourse = useCallback(
    (courseId: string) => {
      const course = findCourse(courseId);
      updateActiveUserData((prev) => {
        const nextEnrollments = { ...prev.enrollments };
        delete nextEnrollments[courseId];
        return { ...prev, enrollments: nextEnrollments };
      });
      if (course) {
        pushToast('Removed from My Learning', `You unenrolled from ${course.title}.`, 'info');
      }
    },
    [findCourse, pushToast, updateActiveUserData]
  );

  const resetCourseProgress = useCallback(
    (courseId: string) => {
      const course = findCourse(courseId);
      if (!course) return;
      const firstLesson = getAllLessonsForCourse(course)[0];
      updateActiveUserData((prev) => {
        const current = prev.enrollments[courseId];
        if (!current) return prev;
        return {
          ...prev,
          enrollments: {
            ...prev.enrollments,
            [courseId]: {
              ...current,
              completedLessonIds: [],
              lastLessonId: firstLesson?.id,
              quizScores: {},
              completedAt: undefined,
            },
          },
          certificates: prev.certificates.filter((cert) => cert.courseId !== courseId),
        };
      });
      pushToast('Progress reset', `All lesson completions for ${course.title} have been cleared.`, 'info');
    },
    [findCourse, pushToast, updateActiveUserData]
  );

  const toggleWishlist = useCallback(
    (courseId: string) => {
      if (!requireSignedIn()) return;
      const course = findCourse(courseId);
      const currentlyWishlisted = activeUserData.wishlist.includes(courseId);
      updateActiveUserData((prev) => ({
        ...prev,
        wishlist: currentlyWishlisted
          ? prev.wishlist.filter((id) => id !== courseId)
          : [...prev.wishlist, courseId],
      }));
      if (course) {
        pushToast(
          currentlyWishlisted ? 'Removed from Wishlist' : 'Saved to Wishlist',
          course.title,
          'info'
        );
      }
    },
    [activeUserData.wishlist, findCourse, pushToast, requireSignedIn, updateActiveUserData]
  );

  const addToCart = useCallback(
    (courseId: string) => {
      if (!requireSignedIn()) return;
      const course = findCourse(courseId);
      if (!course) return;
      if (activeUserData.enrollments[courseId]) {
        pushToast('Already enrolled', `You are already enrolled in ${course.title}.`, 'info');
        return;
      }
      if (activeUserData.cart.includes(courseId)) {
        pushToast('Already in cart', course.title, 'info');
        return;
      }
      updateActiveUserData((prev) => ({
        ...prev,
        cart: [...prev.cart, courseId],
      }));
      pushToast('Added to Cart', course.title);
    },
    [activeUserData.cart, activeUserData.enrollments, findCourse, pushToast, requireSignedIn, updateActiveUserData]
  );

  const removeFromCart = useCallback(
    (courseId: string) => {
      const course = findCourse(courseId);
      updateActiveUserData((prev) => ({
        ...prev,
        cart: prev.cart.filter((id) => id !== courseId),
      }));
      if (course) {
        pushToast('Removed from Cart', course.title, 'info');
      }
    },
    [findCourse, pushToast, updateActiveUserData]
  );

  const checkoutCart = useCallback(
    (promoCode?: string) => {
      if (!requireSignedIn()) return { enrolledCount: 0, discountApplied: false };
      const normalized = (promoCode || '').trim().toUpperCase();
      const discountApplied = normalized === 'LEARNABLE100' || normalized === 'ACCESS2026';
      const count = activeUserData.cart.length;
      if (count === 0) return { enrolledCount: 0, discountApplied };

      updateActiveUserData((prev) => {
        const nextEnrollments = { ...prev.enrollments };
        for (const courseId of prev.cart) {
          const course = findCourse(courseId);
          if (!course || nextEnrollments[courseId]) continue;
          const firstLesson = getAllLessonsForCourse(course)[0];
          nextEnrollments[courseId] = {
            courseId,
            enrolledAt: new Date().toISOString(),
            completedLessonIds: [],
            lastLessonId: firstLesson?.id,
            quizScores: {},
          };
        }
        return {
          ...prev,
          enrollments: nextEnrollments,
          cart: [],
          wishlist: prev.wishlist.filter((id) => !prev.cart.includes(id)),
        };
      });

      pushToast(
        `Demo checkout complete (${count} ${count === 1 ? 'course' : 'courses'})`,
        discountApplied
          ? 'Accessibility scholarship coupon applied — all courses unlocked!'
          : 'All courses are ready in My Learning.'
      );
      return { enrolledCount: count, discountApplied };
    },
    [activeUserData.cart, findCourse, pushToast, requireSignedIn, updateActiveUserData]
  );

  const toggleLessonComplete = useCallback(
    (courseId: string, lessonId: string, forceState?: boolean) => {
      if (!requireSignedIn()) return;
      const course = findCourse(courseId);
      if (!course) return;
      const allLessons = getAllLessonsForCourse(course);
      const lesson = allLessons.find((l) => l.id === lessonId);
      if (!lesson) return;

      let issuedCert: Certificate | null = null;
      let nextCompletedState = false;

      updateActiveUserData((prev, user) => {
        const existing = prev.enrollments[courseId] || {
          courseId,
          enrolledAt: new Date().toISOString(),
          completedLessonIds: [],
          lastLessonId: lessonId,
          quizScores: {},
        };

        const alreadyDone = existing.completedLessonIds.includes(lessonId);
        const shouldComplete = forceState !== undefined ? forceState : !alreadyDone;
        nextCompletedState = shouldComplete;

        if (shouldComplete === alreadyDone && prev.enrollments[courseId]) {
          return prev;
        }

        const nextCompletedIds = shouldComplete
          ? Array.from(new Set([...existing.completedLessonIds, lessonId]))
          : existing.completedLessonIds.filter((id) => id !== lessonId);

        const isNow100Percent =
          allLessons.length > 0 && nextCompletedIds.length >= allLessons.length;

        let nextCertificates = prev.certificates;
        if (isNow100Percent) {
          const existingCert = prev.certificates.find((c) => c.courseId === courseId);
          if (!existingCert) {
            const newCert: Certificate = {
              id: `cert-${user.id}-${course.id}`,
              userId: user.id,
              studentName: user.name,
              courseId: course.id,
              courseTitle: course.title,
              instructorName: course.instructor.name,
              totalHours: course.totalHours,
              lessonCount: allLessons.length,
              issuedAt: new Date().toISOString(),
              verificationCode: generateVerificationCode(course.id),
            };
            nextCertificates = [...prev.certificates, newCert];
            issuedCert = newCert;
          }
        }

        const dayNames: Array<'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat'> = [
          'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat',
        ];
        const todayKey = dayNames[new Date().getDay()];
        const deltaMinutes = shouldComplete ? lesson.durationMinutes : 0;

        return {
          ...prev,
          enrollments: {
            ...prev.enrollments,
            [courseId]: {
              ...existing,
              completedLessonIds: nextCompletedIds,
              lastLessonId: lessonId,
              completedAt: isNow100Percent ? existing.completedAt || new Date().toISOString() : undefined,
            },
          },
          certificates: nextCertificates,
          studyPlanner: {
            ...prev.studyPlanner,
            weeklyMinutes: {
              ...prev.studyPlanner.weeklyMinutes,
              [todayKey]: (prev.studyPlanner.weeklyMinutes[todayKey] || 0) + deltaMinutes,
            },
          },
        };
      });

      if (issuedCert) {
        setNewlyEarnedCertificate(issuedCert);
        pushToast(
          'Course Completed — Certificate Unlocked!',
          `Congratulations! You finished 100% of ${course.title}.`
        );
      } else {
        pushToast(
          nextCompletedState ? 'Lesson marked complete' : 'Lesson marked incomplete',
          lesson.title,
          nextCompletedState ? 'success' : 'info'
        );
      }
    },
    [findCourse, pushToast, requireSignedIn, updateActiveUserData]
  );

  const setLastAccessedLesson = useCallback(
    (courseId: string, lessonId: string) => {
      updateActiveUserData((prev) => {
        const progress = prev.enrollments[courseId];
        if (!progress || progress.lastLessonId === lessonId) return prev;
        return {
          ...prev,
          enrollments: {
            ...prev.enrollments,
            [courseId]: { ...progress, lastLessonId: lessonId },
          },
        };
      });
    },
    [updateActiveUserData]
  );

  const recordQuizResult = useCallback(
    (courseId: string, lessonId: string, score: number, total: number) => {
      const passed = total > 0 && score / total >= 0.5;
      updateActiveUserData((prev) => {
        const progress = prev.enrollments[courseId] || {
          courseId,
          enrolledAt: new Date().toISOString(),
          completedLessonIds: [],
          lastLessonId: lessonId,
          quizScores: {},
        };
        return {
          ...prev,
          enrollments: {
            ...prev.enrollments,
            [courseId]: {
              ...progress,
              quizScores: {
                ...progress.quizScores,
                [lessonId]: { score, total, passed, attemptedAt: new Date().toISOString() },
              },
            },
          },
        };
      });
      pushToast(
        passed ? `Knowledge Check Passed (${score}/${total})` : `Knowledge Check Completed (${score}/${total})`,
        passed ? 'Great comprehension of these concepts!' : 'Review the explanations and retry anytime.',
        passed ? 'success' : 'warning'
      );
    },
    [pushToast, updateActiveUserData]
  );

  const addNote = useCallback(
    (courseId: string, lessonId: string, timestampLabel: string, content: string) => {
      const trimmed = content.trim();
      if (!trimmed || !requireSignedIn()) return;
      updateActiveUserData((prev, user) => ({
        ...prev,
        notes: [
          {
            id: `note-${Date.now()}`,
            userId: user.id,
            courseId,
            lessonId,
            timestampLabel: timestampLabel || '00:00',
            content: trimmed,
            createdAt: new Date().toISOString(),
          },
          ...prev.notes,
        ],
      }));
      pushToast('Note saved', 'Added to your personal lesson notebook.');
    },
    [pushToast, requireSignedIn, updateActiveUserData]
  );

  const editNote = useCallback(
    (noteId: string, timestampLabel: string, content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      updateActiveUserData((prev) => ({
        ...prev,
        notes: prev.notes.map((n) =>
          n.id === noteId
            ? {
                ...n,
                timestampLabel: timestampLabel || n.timestampLabel,
                content: trimmed,
                updatedAt: new Date().toISOString(),
              }
            : n
        ),
      }));
      pushToast('Note updated', undefined, 'info');
    },
    [pushToast, updateActiveUserData]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      updateActiveUserData((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== noteId),
      }));
      pushToast('Note deleted', undefined, 'info');
    },
    [pushToast, updateActiveUserData]
  );

  const addQnaPost = useCallback(
    (courseId: string, lessonId: string, title: string, body: string) => {
      if (!title.trim() || !body.trim() || !currentUser) return;
      const newPost: QnaPost = {
        id: `qna-${Date.now()}`,
        courseId,
        lessonId,
        authorName: currentUser.name,
        authorRole: currentUser.roleType === 'instructor' ? 'Instructor' : 'Student',
        title: title.trim(),
        body: body.trim(),
        createdAt: new Date().toISOString(),
        likedByUserIds: [],
        replies: [],
      };
      setState((prev) => ({ ...prev, qnaPosts: [newPost, ...prev.qnaPosts] }));
      pushToast('Question posted', 'Your discussion post is live.');
    },
    [currentUser, pushToast]
  );

  const addQnaReply = useCallback(
    (postId: string, body: string) => {
      if (!body.trim() || !currentUser) return;
      setState((prev) => ({
        ...prev,
        qnaPosts: prev.qnaPosts.map((post) =>
          post.id === postId
            ? {
                ...post,
                replies: [
                  ...post.replies,
                  {
                    id: `reply-${Date.now()}`,
                    authorName: currentUser.name,
                    authorRole: currentUser.roleType === 'instructor' ? 'Instructor' : 'Learner',
                    body: body.trim(),
                    createdAt: new Date().toISOString(),
                    likedByUserIds: [],
                  },
                ],
              }
            : post
        ),
      }));
      pushToast('Reply posted', undefined);
    },
    [currentUser, pushToast]
  );

  const toggleLikeQnaPost = useCallback(
    (postId: string) => {
      if (!currentUser) return;
      setState((prev) => ({
        ...prev,
        qnaPosts: prev.qnaPosts.map((post) => {
          if (post.id !== postId) return post;
          const likes = post.likedByUserIds || [];
          const hasLiked = likes.includes(currentUser.id);
          return {
            ...post,
            likedByUserIds: hasLiked
              ? likes.filter((id) => id !== currentUser.id)
              : [...likes, currentUser.id],
          };
        }),
      }));
    },
    [currentUser]
  );

  const toggleLikeQnaReply = useCallback(
    (postId: string, replyId: string) => {
      if (!currentUser) return;
      setState((prev) => ({
        ...prev,
        qnaPosts: prev.qnaPosts.map((post) => {
          if (post.id !== postId) return post;
          return {
            ...post,
            replies: post.replies.map((rep) => {
              if (rep.id !== replyId) return rep;
              const likes = rep.likedByUserIds || [];
              const hasLiked = likes.includes(currentUser.id);
              return {
                ...rep,
                likedByUserIds: hasLiked
                  ? likes.filter((id) => id !== currentUser.id)
                  : [...likes, currentUser.id],
              };
            }),
          };
        }),
      }));
    },
    [currentUser]
  );

  const addCourseReview = useCallback(
    (courseId: string, rating: number, comment: string) => {
      if (!comment.trim() || !currentUser) return;
      const review: CourseReview = {
        id: `rev-${Date.now()}`,
        authorName: currentUser.name,
        authorRole: currentUser.role,
        rating,
        createdAt: new Date().toISOString().slice(0, 10),
        comment: comment.trim(),
        helpfulCount: 0,
      };
      setState((prev) => ({
        ...prev,
        customReviews: {
          ...prev.customReviews,
          [courseId]: [review, ...(prev.customReviews[courseId] || [])],
        },
      }));
      pushToast('Review published', 'Thank you for sharing feedback with fellow learners.');
    },
    [currentUser, pushToast]
  );

  const submitFeedback = useCallback(
    (payload: {
      category: FeedbackCategory;
      title: string;
      description: string;
      courseId?: string;
      rating?: number;
    }) => {
      const report: FeedbackReport = {
        id: `fb-${Date.now()}`,
        userId: currentUser?.id || 'guest',
        authorName: currentUser?.name || 'Guest Learner',
        category: payload.category,
        courseId: payload.courseId,
        rating: payload.rating,
        title: payload.title.trim(),
        description: payload.description.trim(),
        status: 'open',
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        feedbackReports: [report, ...prev.feedbackReports],
      }));
      if (payload.courseId && payload.rating && payload.description.trim() && currentUser) {
        const review: CourseReview = {
          id: `rev-${Date.now()}`,
          authorName: currentUser.name,
          authorRole: currentUser.role,
          rating: payload.rating,
          createdAt: new Date().toISOString().slice(0, 10),
          comment: payload.description.trim(),
          helpfulCount: 0,
        };
        setState((prev) => ({
          ...prev,
          customReviews: {
            ...prev.customReviews,
            [payload.courseId!]: [review, ...(prev.customReviews[payload.courseId!] || [])],
          },
        }));
      }
      pushToast('Feedback Submitted', 'Your report has been recorded in the LearnAble Feedback Queue.');
    },
    [currentUser, pushToast]
  );

  const loginWithCredentials = useCallback(
    (email: string, password: string, rememberMe = true) => {
      const normalized = email.trim().toLowerCase();
      const user = state.users.find((u) => u.email.toLowerCase() === normalized);
      if (!user) {
        return { ok: false, error: 'No LearnAble account found with that email address.' };
      }
      if (user.status === 'suspended') {
        return { ok: false, error: 'This account is suspended. Contact an administrator.' };
      }
      if (user.password && user.password !== password) {
        return { ok: false, error: 'Incorrect password. Use Forgot Password or Demo Quick Sign-In.' };
      }
      setState((prev) => ({
        ...prev,
        currentUserId: user.id,
        rememberedEmail: rememberMe ? user.email : '',
        userData: {
          ...prev.userData,
          [user.id]: prev.userData[user.id] || createInitialUserData(user.id),
        },
      }));
      pushToast(`Welcome back, ${user.name}!`, user.role);
      return { ok: true };
    },
    [pushToast, state.users]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    pushToast('Signed out', 'You have been logged out of LearnAble.', 'info');
  }, [pushToast]);

  const recoverPassword = useCallback(
    (email: string, newPassword: string) => {
      const normalized = email.trim().toLowerCase();
      const exists = state.users.some((u) => u.email.toLowerCase() === normalized);
      if (!exists) {
        return { ok: false, error: 'No account found for that email address.' };
      }
      if (newPassword.length < 8) {
        return { ok: false, error: 'New password must be at least 8 characters long.' };
      }
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.email.toLowerCase() === normalized ? { ...u, password: newPassword } : u
        ),
      }));
      pushToast('Password Updated', 'You can now sign in with your new password.');
      return { ok: true };
    },
    [pushToast, state.users]
  );

  const changePassword = useCallback(
    (currentPassword: string, newPassword: string) => {
      if (!currentUser) return { ok: false, error: 'Please sign in first.' };
      if (currentUser.password && currentUser.password !== currentPassword) {
        return { ok: false, error: 'Current password does not match.' };
      }
      if (newPassword.length < 8) {
        return { ok: false, error: 'New password must be at least 8 characters.' };
      }
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === currentUser.id ? { ...u, password: newPassword } : u
        ),
      }));
      pushToast('Password Changed', 'Your password has been updated securely.');
      return { ok: true };
    },
    [currentUser, pushToast]
  );

  const switchUser = useCallback(
    (userId: string) => {
      const target = state.users.find((u) => u.id === userId);
      if (!target) return;
      if (target.status === 'suspended') {
        pushToast('Account suspended', 'Cannot switch to a suspended account.', 'warning');
        return;
      }
      setState((prev) => ({
        ...prev,
        currentUserId: userId,
        userData: {
          ...prev.userData,
          [userId]: prev.userData[userId] || createInitialUserData(userId),
        },
      }));
      pushToast(`Signed in as ${target.name}`, target.role, 'info');
    },
    [pushToast, state.users]
  );

  const signUpUser = useCallback(
    ({ name, email, password, role }: SignUpPayload) => {
      const trimmedName = name.trim();
      const trimmedEmail = email.trim().toLowerCase();
      if (!trimmedName || !trimmedEmail || password.length < 8) {
        return { ok: false, error: 'Provide full name, valid email, and password (8+ chars).' };
      }
      const existing = state.users.find((u) => u.email.toLowerCase() === trimmedEmail);
      if (existing) {
        return { ok: false, error: 'An account with this email already exists. Please sign in.' };
      }

      const newUser: UserAccount = {
        id: `user-${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
        password,
        role: (role || '').trim() || 'Lifelong Learner',
        roleType: 'student',
        status: 'active',
        avatarInitials: getInitials(trimmedName),
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        currentUserId: newUser.id,
        users: [...prev.users, newUser],
        userData: {
          ...prev.userData,
          [newUser.id]: createInitialUserData(newUser.id),
        },
      }));
      pushToast(`Welcome to LearnAble, ${newUser.name}!`, 'Your learner profile and accessibility settings are ready.');
      return { ok: true };
    },
    [pushToast, state.users]
  );

  const updateCurrentUserProfile = useCallback(
    (name: string, role: string) => {
      const trimmedName = name.trim();
      if (!trimmedName || !currentUser) return;
      setState((prev) => {
        const uid = currentUser.id;
        const currentData = prev.userData[uid] || createInitialUserData(uid);
        return {
          ...prev,
          users: prev.users.map((u) =>
            u.id === uid
              ? {
                  ...u,
                  name: trimmedName,
                  role: role.trim() || u.role,
                  avatarInitials: getInitials(trimmedName),
                }
              : u
          ),
          userData: {
            ...prev.userData,
            [uid]: {
              ...currentData,
              certificates: currentData.certificates.map((cert) => ({
                ...cert,
                studentName: trimmedName,
              })),
            },
          },
        };
      });
      pushToast('Profile updated', `Certificates will display "${trimmedName}".`);
    },
    [currentUser, pushToast]
  );

  const subscribeToPlan = useCallback(
    (planId: SubscriptionPlanId, billing: SubscriptionBilling) => {
      if (!requireSignedIn()) return;
      const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
      if (!plan) return;
      const priceInr = billing === 'yearly' ? plan.yearlyInr : plan.monthlyInr;
      const now = new Date();
      const renews = new Date(now);
      renews.setMonth(renews.getMonth() + (billing === 'yearly' ? 12 : 1));

      updateActiveUserData((prev) => ({
        ...prev,
        subscription: {
          planId,
          billing,
          status: 'active',
          startedAt: now.toISOString(),
          renewsAt: renews.toISOString(),
          priceInr,
        },
      }));
      pushToast(`Subscribed to ${plan.name}`, `Demo ${billing} plan activated (₹${priceInr}).`);
    },
    [pushToast, requireSignedIn, updateActiveUserData]
  );

  const cancelSubscription = useCallback(() => {
    updateActiveUserData((prev) => ({
      ...prev,
      subscription: { ...prev.subscription, planId: 'free', priceInr: 0, status: 'cancelled' },
    }));
    pushToast('Subscription switched to Free Plan', 'Demo subscription cancelled.', 'info');
  }, [pushToast, updateActiveUserData]);

  const updateDailyGoal = useCallback(
    (minutes: number) => {
      updateActiveUserData((prev) => ({
        ...prev,
        studyPlanner: { ...prev.studyPlanner, dailyGoalMinutes: Math.max(10, Math.min(300, minutes)) },
      }));
      pushToast('Daily study goal updated', `${minutes} minutes/day target saved.`);
    },
    [pushToast, updateActiveUserData]
  );

  const toggleStudyReminders = useCallback(() => {
    updateActiveUserData((prev) => ({
      ...prev,
      studyPlanner: {
        ...prev.studyPlanner,
        remindersEnabled: !prev.studyPlanner.remindersEnabled,
      },
    }));
  }, [updateActiveUserData]);

  const addStudySession = useCallback(
    (day: StudySession['day'], topic: string, minutes: number) => {
      if (!topic.trim()) return;
      updateActiveUserData((prev) => ({
        ...prev,
        studyPlanner: {
          ...prev.studyPlanner,
          sessions: [
            ...prev.studyPlanner.sessions,
            { id: `ss-${Date.now()}`, day, topic: topic.trim(), minutes, completed: false },
          ],
        },
      }));
      pushToast('Study session scheduled', `${day}: ${topic.trim()}`);
    },
    [pushToast, updateActiveUserData]
  );

  const toggleStudySessionComplete = useCallback(
    (sessionId: string) => {
      updateActiveUserData((prev) => ({
        ...prev,
        studyPlanner: {
          ...prev.studyPlanner,
          sessions: prev.studyPlanner.sessions.map((s) =>
            s.id === sessionId ? { ...s, completed: !s.completed } : s
          ),
        },
      }));
    },
    [updateActiveUserData]
  );

  const deleteStudySession = useCallback(
    (sessionId: string) => {
      updateActiveUserData((prev) => ({
        ...prev,
        studyPlanner: {
          ...prev.studyPlanner,
          sessions: prev.studyPlanner.sessions.filter((s) => s.id !== sessionId),
        },
      }));
    },
    [updateActiveUserData]
  );

  const hasInstructorPrivilege =
    currentUser?.roleType === 'instructor' || currentUser?.roleType === 'admin';

  const createInstructorCourse = useCallback(
    (payload: NewCoursePayload): Course | null => {
      if (!hasInstructorPrivilege || !currentUser) {
        pushToast('Instructor Access Required', 'Switch to an Instructor or Admin account to create courses.', 'warning');
        return null;
      }
      const slug = payload.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const id = `course-custom-${Date.now()}`;
      const newCourse: Course = {
        id,
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        title: payload.title.trim(),
        subtitle: payload.subtitle.trim(),
        description: payload.description.trim(),
        category: payload.category,
        level: payload.level,
        language: 'English (Captions & Transcripts)',
        lastUpdated: 'December 2026',
        price: payload.price,
        originalPrice: payload.price > 0 ? Math.round(payload.price * 2.5) : 999,
        isFree: payload.price === 0,
        isNew: true,
        isAccessibilityCertified: true,
        isPublished: true,
        createdByUserId: currentUser.id,
        rating: 5.0,
        reviewCount: 0,
        studentsEnrolled: 1,
        totalHours: Number(
          (
            payload.sections.flatMap((s) => s.lessons).reduce((m, l) => m + l.durationMinutes, 0) / 60
          ).toFixed(1)
        ) || 1.0,
        thumbnailUrl: payload.thumbnailUrl || '/images/fallback-course.jpg',
        thumbnailAccent: '#6D28D2',
        thumbnailSecondary: '#1C1D1F',
        accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly'],
        whatYouWillLearn: [
          `Master core concepts in ${payload.title}`,
          'Apply lessons with structured transcripts and study summaries',
        ],
        requirements: ['No special tools required beyond a modern browser'],
        instructor: {
          name: currentUser.name,
          title: currentUser.role,
          bio: `${currentUser.name} creates accessible, multi-format courses on LearnAble.`,
          avatarInitials: currentUser.avatarInitials,
          avatarColor: '#6D28D2',
          rating: 4.9,
          studentsCount: 1200,
          coursesCount: 1,
        },
        sections: payload.sections,
        reviews: [],
      };
      setState((prev) => ({
        ...prev,
        customCourses: [newCourse, ...prev.customCourses],
      }));
      pushToast('Course Published', `${newCourse.title} is now live in the LearnAble catalog.`);
      return newCourse;
    },
    [currentUser, hasInstructorPrivilege, pushToast]
  );

  const updateInstructorCourse = useCallback(
    (courseId: string, updates: Partial<Course>): boolean => {
      if (!hasInstructorPrivilege) {
        pushToast('Unauthorized', 'Instructor or Admin permissions required.', 'warning');
        return false;
      }
      setState((prev) => ({
        ...prev,
        courseOverrides: {
          ...prev.courseOverrides,
          [courseId]: { ...(prev.courseOverrides[courseId] || {}), ...updates },
        },
      }));
      pushToast('Course Updated', 'Changes saved cleanly.');
      return true;
    },
    [hasInstructorPrivilege, pushToast]
  );

  const deleteInstructorCourse = useCallback(
    (courseId: string): boolean => {
      if (!hasInstructorPrivilege) {
        pushToast('Unauthorized', 'Instructor or Admin permissions required.', 'warning');
        return false;
      }
      setState((prev) => ({
        ...prev,
        deletedCourseIds: [...prev.deletedCourseIds, courseId],
      }));
      pushToast('Course Deleted', 'Removed from active catalog.', 'info');
      return true;
    },
    [hasInstructorPrivilege, pushToast]
  );

  const toggleCoursePublished = useCallback(
    (courseId: string): boolean => {
      if (!hasInstructorPrivilege) {
        pushToast('Unauthorized', 'Instructor or Admin permissions required.', 'warning');
        return false;
      }
      const target = findCourse(courseId);
      const nextPublished = target?.isPublished === false;
      setState((prev) => ({
        ...prev,
        courseOverrides: {
          ...prev.courseOverrides,
          [courseId]: { ...(prev.courseOverrides[courseId] || {}), isPublished: nextPublished },
        },
      }));
      pushToast(nextPublished ? 'Course Published' : 'Course Unpublished', target?.title, 'info');
      return true;
    },
    [findCourse, hasInstructorPrivilege, pushToast]
  );

  const isAdmin = currentUser?.roleType === 'admin';

  const adminUpdateUserRole = useCallback(
    (userId: string, roleType: UserRoleType): boolean => {
      if (!isAdmin) {
        pushToast('403 Forbidden', 'Administrator privileges required.', 'warning');
        return false;
      }
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, roleType } : u)),
      }));
      pushToast('User Role Updated', `Assigned ${roleType} permissions.`);
      return true;
    },
    [isAdmin, pushToast]
  );

  const adminToggleUserStatus = useCallback(
    (userId: string): boolean => {
      if (!isAdmin) {
        pushToast('403 Forbidden', 'Administrator privileges required.', 'warning');
        return false;
      }
      if (userId === currentUser?.id) {
        pushToast('Action blocked', 'Administrators cannot suspend their own active session.', 'warning');
        return false;
      }
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
        ),
      }));
      pushToast('User Status Updated', undefined, 'info');
      return true;
    },
    [currentUser?.id, isAdmin, pushToast]
  );

  const adminAddCategory = useCallback(
    (categoryName: string): boolean => {
      if (!isAdmin) {
        pushToast('403 Forbidden', 'Administrator privileges required.', 'warning');
        return false;
      }
      const trimmed = categoryName.trim();
      if (!trimmed) return false;
      setState((prev) => ({
        ...prev,
        categories: prev.categories.includes(trimmed)
          ? prev.categories
          : [...prev.categories, trimmed],
      }));
      pushToast('Category Added', trimmed);
      return true;
    },
    [isAdmin, pushToast]
  );

  const adminDeleteCategory = useCallback(
    (categoryName: string): boolean => {
      if (!isAdmin) {
        pushToast('403 Forbidden', 'Administrator privileges required.', 'warning');
        return false;
      }
      setState((prev) => ({
        ...prev,
        categories: prev.categories.filter((c) => c !== categoryName),
      }));
      pushToast('Category Removed', categoryName, 'info');
      return true;
    },
    [isAdmin, pushToast]
  );

  const adminUpdateFeedbackStatus = useCallback(
    (feedbackId: string, status: FeedbackReport['status']): boolean => {
      if (!isAdmin) {
        pushToast('403 Forbidden', 'Administrator privileges required.', 'warning');
        return false;
      }
      setState((prev) => ({
        ...prev,
        feedbackReports: prev.feedbackReports.map((fb) =>
          fb.id === feedbackId ? { ...fb, status } : fb
        ),
      }));
      pushToast('Issue Status Updated', `Marked as ${status}.`, 'info');
      return true;
    },
    [isAdmin, pushToast]
  );

  const verifyCertificateCode = useCallback(
    (code: string): Certificate | undefined => {
      const normalized = code.trim().toUpperCase();
      if (!normalized) return undefined;
      for (const uid of Object.keys(state.userData)) {
        const found = state.userData[uid]?.certificates.find(
          (c) => c.verificationCode.toUpperCase() === normalized || c.id.toUpperCase() === normalized
        );
        if (found) return found;
      }
      return undefined;
    },
    [state.userData]
  );

  const getCertificateById = useCallback(
    (certificateId: string): Certificate | undefined => {
      for (const uid of Object.keys(state.userData)) {
        const found = state.userData[uid]?.certificates.find(
          (c) => c.id === certificateId || c.verificationCode === certificateId
        );
        if (found) return found;
      }
      return undefined;
    },
    [state.userData]
  );

  const resetDemoWorkspace = useCallback(() => {
    const fresh = clearAllPersistedData();
    setState(fresh);
    setNewlyEarnedCertificate(null);
    pushToast('Demo data restored', 'Reset to initial sample accounts, courses, and certificates.', 'info');
  }, [pushToast]);

  return (
    <AppContext.Provider
      value={{
        courses,
        allCoursesIncludingDrafts,
        categories: state.categories,
        currentUser,
        isAuthenticated,
        rememberedEmail: state.rememberedEmail,
        users: state.users,
        enrollments: activeUserData.enrollments,
        wishlist: activeUserData.wishlist,
        cart: activeUserData.cart,
        certificates: activeUserData.certificates,
        notes: activeUserData.notes,
        qnaPosts: state.qnaPosts,
        feedbackReports: state.feedbackReports,
        subscription: activeUserData.subscription,
        studyPlanner: activeUserData.studyPlanner,
        totalEnrollmentsCount,
        toasts,
        newlyEarnedCertificate,
        dismissToast,
        clearNewCertificateModal: () => setNewlyEarnedCertificate(null),
        pushToast,
        isEnrolled,
        isInWishlist,
        isInCart,
        getCourseProgressPercent,
        getCertificateForCourse,
        getCourseReviews,
        enrollCourse,
        unenrollCourse,
        resetCourseProgress,
        toggleWishlist,
        addToCart,
        removeFromCart,
        checkoutCart,
        toggleLessonComplete,
        setLastAccessedLesson,
        recordQuizResult,
        addNote,
        editNote,
        deleteNote,
        addQnaPost,
        addQnaReply,
        toggleLikeQnaPost,
        toggleLikeQnaReply,
        addCourseReview,
        submitFeedback,
        loginWithCredentials,
        logout,
        recoverPassword,
        changePassword,
        switchUser,
        signUpUser,
        updateCurrentUserProfile,
        subscribeToPlan,
        cancelSubscription,
        updateDailyGoal,
        toggleStudyReminders,
        addStudySession,
        toggleStudySessionComplete,
        deleteStudySession,
        createInstructorCourse,
        updateInstructorCourse,
        deleteInstructorCourse,
        toggleCoursePublished,
        adminUpdateUserRole,
        adminToggleUserStatus,
        adminAddCategory,
        adminDeleteCategory,
        adminUpdateFeedbackStatus,
        verifyCertificateCode,
        getCertificateById,
        resetDemoWorkspace,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
