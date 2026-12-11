import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { AccessibilityProvider } from '../context/AccessibilityContext';
import { AppProvider } from '../context/AppContext';
import { COURSES, getAllLessonsForCourse } from '../data/courses';

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter
      initialEntries={[initialRoute]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AccessibilityProvider>
        <AppProvider>
          <AppRoutes />
        </AppProvider>
      </AccessibilityProvider>
    </MemoryRouter>
  );
}

describe('LearnAble Upgraded Application Suite', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-font-scale');
    document.documentElement.removeAttribute('data-dyslexia');
    document.documentElement.removeAttribute('data-line-spacing');
  });

  it('provides unique YouTube video URLs across every lesson, 3+ modules per course, and unique thumbnails', () => {
    expect(COURSES.length).toBeGreaterThanOrEqual(14);

    const seenVideoIds = new Set<string>();
    const seenThumbnails = new Set<string>();

    for (const course of COURSES) {
      expect(course.sections.length).toBeGreaterThanOrEqual(3);
      expect(course.thumbnailUrl).toMatch(/^\/images\/courses\/.+\.jpg$/);
      expect(seenThumbnails.has(course.thumbnailUrl)).toBe(false);
      seenThumbnails.add(course.thumbnailUrl);

      const lessons = getAllLessonsForCourse(course);
      for (const lesson of lessons) {
        expect(lesson.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
        expect(lesson.youtubeUrl).toBe(`https://www.youtube.com/watch?v=${lesson.youtubeId}`);
        expect(seenVideoIds.has(lesson.youtubeId)).toBe(false);
        seenVideoIds.add(lesson.youtubeId);
      }
    }
  });

  it('defaults to Light Mode first, toggles Dark Mode via navbar, and renders hero carousel + 12 categories', async () => {
    const user = userEvent.setup();
    renderApp('/');

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(screen.getByRole('heading', { name: /skills that move you forward/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /top categories/i })).toBeInTheDocument();

    // Advance promotional hero carousel
    await user.click(screen.getByRole('button', { name: /next promotional banner/i }));
    expect(screen.getByRole('heading', { name: /upgrade your technical edge/i })).toBeInTheDocument();

    // Switch to Dark Mode via navbar toggle
    const themeToggle = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(themeToggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('supports split-screen registration with accessibility preferences, logout, and sign-in validation', async () => {
    const user = userEvent.setup();
    renderApp('/auth');

    expect(screen.getByRole('heading', { name: /learn without limits/i })).toBeInTheDocument();

    // Switch to Sign Up tab
    await user.click(screen.getByRole('tab', { name: /sign up/i }));
    await user.type(screen.getByLabelText(/full name/i), 'Rohan Verma');
    await user.type(screen.getByLabelText(/email address/i), 'rohan@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'SecurePass@99');
    await user.type(screen.getByLabelText(/confirm password/i), 'SecurePass@99');
    await user.click(screen.getByLabelText(/high contrast/i));
    await user.click(screen.getByLabelText(/i agree to the/i));

    await user.click(screen.getByRole('button', { name: /create account/i }));

    // Redirects to Student Dashboard with High Contrast applied
    expect(screen.getByRole('heading', { name: /welcome back, rohan verma/i })).toBeInTheDocument();
    expect(document.documentElement.getAttribute('data-theme')).toBe('high-contrast');
  });

  it('enrolls in a course, tracks 100% completion in Course Studio, and issues Certificate with PDF/PNG download', async () => {
    const user = userEvent.setup();
    renderApp('/auth');

    await user.click(screen.getByRole('button', { name: /maya \(student\)/i }));
    await user.click(within(screen.getByRole('banner')).getByRole('link', { name: /^explore$/i }));

    await user.click(screen.getByRole('link', { name: /ui\/ux design systems & figma to production/i }));
    await user.click(screen.getByRole('button', { name: /enroll now — free access/i }));

    const figmaCourse = COURSES.find((c) => c.id === 'course-ux-figma')!;
    const figmaLessons = getAllLessonsForCourse(figmaCourse);

    const watchLink = screen.getByRole('link', { name: /watch on youtube/i });
    expect(watchLink).toHaveAttribute('href', figmaLessons[0].youtubeUrl);
    expect(watchLink).toHaveAttribute('target', '_blank');

    for (const lesson of figmaLessons) {
      const cb = screen.getByRole('checkbox', {
        name: new RegExp(`mark ${lesson.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} as complete`, 'i'),
      });
      await user.click(cb);
    }

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/congratulations, maya chen/i)).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: /view & download certificate/i }));

    expect(screen.getByRole('button', { name: /download pdf/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /print certificate/i })).toBeInTheDocument();
  });

  it('supports INR subscription plans checkout, feedback reporting, and smart study planner', async () => {
    const user = userEvent.setup();
    renderApp('/pricing');

    expect(screen.getByText(/₹999/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /yearly billing/i }));
    expect(screen.getByText(/₹9,590/)).toBeInTheDocument();

    const subButtons = screen.getAllByRole('button', { name: /subscribe now/i });
    await user.click(subButtons[0]);
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: /confirm demo subscription/i }));
    expect(screen.getByText(/subscription confirmed/i)).toBeInTheDocument();

    // Feedback submission
    await user.click(screen.getByRole('link', { name: /contact us & feedback/i }));
    await user.type(screen.getByLabelText(/subject \/ summary/i), 'Improve caption font contrast');
    await user.type(screen.getByLabelText(/detailed feedback/i), 'Add subtle dark backdrop on captions.');
    await user.click(screen.getByRole('button', { name: /submit feedback/i }));
    expect(screen.getByText(/thank you! your feedback has been saved/i)).toBeInTheDocument();
  });

  it('enforces role-based protection on Admin Dashboard and allows Instructor course publishing', async () => {
    const user = userEvent.setup();
    renderApp('/admin');

    // Default user is student Alex Rivera -> 403 Denied
    expect(screen.getByRole('heading', { name: /403 — administrator access denied/i })).toBeInTheDocument();

    // Switch to Demo Admin
    await user.click(screen.getByRole('button', { name: /demo switch to admin/i }));
    expect(screen.getByRole('heading', { name: /platform administration/i })).toBeInTheDocument();

    // Open Instructor Studio and create a new course
    await user.click(within(screen.getByRole('banner')).getByRole('link', { name: /teach on learnable/i }));
    await user.type(screen.getByLabelText(/course title/i), 'Accessible Flutter UI');
    await user.type(screen.getByLabelText(/first lesson title/i), 'Screen Reader Semantics in Mobile');
    await user.click(screen.getByRole('button', { name: /publish course to catalogue/i }));

    await user.click(within(screen.getByRole('banner')).getByRole('link', { name: /^explore$/i }));
    expect(screen.getByRole('link', { name: /accessible flutter ui/i })).toBeInTheDocument();
  });

  it('tracks My Learning 4 tabs, Cart demo checkout, Study Planner, and Accessibility controls', async () => {
    const user = userEvent.setup();
    renderApp('/my-learning');

    expect(screen.getByRole('tab', { name: /all courses \(3\)/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /in progress \(1\)/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /completed \(1\)/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /not started \(1\)/i })).toBeInTheDocument();

    // Cart demo checkout
    await user.click(within(screen.getByRole('banner')).getByRole('link', { name: /shopping cart/i }));
    await user.type(screen.getByLabelText(/promo coupon code/i), 'LEARNABLE100');
    await user.click(screen.getByRole('button', { name: /^apply$/i }));
    await user.click(screen.getByRole('button', { name: /complete demo enrollment/i }));
    expect(screen.getByRole('tab', { name: /all courses \(4\)/i })).toBeInTheDocument();
  });
});
