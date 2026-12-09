# LearnAble — Learn Without Limits

**Case Study 3: Developing an Accessible E-Learning Platform**

LearnAble is a dark-mode-first, WCAG 2.2 Level AA-oriented online learning platform built directly inside the `elearn` workspace using React, TypeScript, and Vite.

## Key Implemented Capabilities

- **Dark-Mode-First Theme & Light Mode Toggle**: Deep midnight navy (`#100D20`), dark purple (`#19142F`), charcoal-purple cards (`#211B39`), and vibrant violet accents (`#783BFA` / `#9D55FF`) by default, paired with a complete Light Mode, High Contrast AAA mode, and Warm Low-Glare paper theme persisted via `localStorage`.
- **Unique Split-Screen Authentication (`/auth`, `/login`, `/signup`)**: Purple gradient educational showcase with student illustration on the left and Sign In / Sign Up / Forgot Password / Simplified Accessibility Login forms with password strength meter and registration-time accessibility preferences on the right.
- **Image-Rich Homepage & 16-Course Catalogue**: 3-slide Promotional Hero Carousel, 12 Explore Categories, horizontally scrollable course collections, unique SVG course illustrations under `public/images/courses/` with `fallback-course.svg` error handling, and full filtering/sorting/grid-list views (`/courses`).
- **Individual Verified YouTube Lessons & Left-Sidebar Learning Studio (`/learn/:slug`)**: All 89 curated lessons across 16 courses (each with >= 3 modules) include their own unique YouTube URL, `Watch on YouTube` (`target="_blank" rel="noopener noreferrer"`), closed captions metadata, searchable downloadable `.txt` transcripts, Web Speech API Read-Aloud audio, editable timestamped notes, downloadable study notes, interactive quizzes, and Q&A discussion with helpful-answer likes.
- **Student Dashboard (`/dashboard`) & My Learning (`/my-learning`)**: Weekly activity chart, daily streak & achievement badges, All / In Progress / Completed / Not Started / Wishlist tabs, Smart Study Planner (`/planner`), Structured Learning Paths (`/paths`), and Side-by-Side Course Comparison (`/compare`).
- **Certificates (`/certificates`)**: Unlocked strictly at 100% completion with unique verification code (`LA-2026-...`), verification lookup, printable view, HTML5 Canvas PNG download, and in-browser **Download PDF** generation.
- **INR Subscription Plans (`/pricing`) & Cart (`/cart`)**: Free, Student Plus, Premium, and Institution plans in INR with Monthly/Yearly billing, comparison table, and simulated demo checkout (separate from one-time course purchases; demo coupons `LEARNABLE100`, `ACCESS2026`).
- **Feedback (`/feedback`), Instructor Studio (`/instructor`) & Role-Protected Admin Console (`/admin`)**: Full course creation/publishing tools for instructors, and role-guarded user, category, course, and accessibility issue governance for admins.

## Scripts

```bash
npm install
npm run dev
npm test
npm run build
```

## Demo Accounts (Local Demonstration Auth)

Switch accounts on `/auth` or via the Profile Menu:
- **Student**: `alex.rivera@learnable.edu` (`LearnAble@2026`) or `maya.chen@learnable.edu` (`LearnAble@2026`)
- **Instructor**: `marcus.instructor@learnable.edu` (`LearnAble@2026`)
- **Admin**: `admin@learnable.edu` (`Admin@2026`)
