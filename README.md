# LearnAble — Learn Without Limits

**Case Study 3: Developing an Accessible E-Learning Platform**

LearnAble is a modern, WCAG 2.2 Level AA-oriented commercial e-learning marketplace built directly inside the `elearn` workspace with React, TypeScript, and Vite. It pairs a clean, Udemy-inspired visual storefront with multi-format accessible instruction, individual YouTube video integration per lesson, real educational photography, interactive study tools, and verifiable completion certificates.

## Live & Repository Links

- **GitHub Repository**: https://github.com/rbv404/elearn
- **Vercel Production Project**: https://elearn-eco-6719.vercel.app *(Note: Vercel Deployment Protection / Vercel Login may apply depending on project privacy settings in your Vercel dashboard — see Vercel settings note below to make public if gated.)*

## Implemented Features & Highlights

- **Commercial Light-Mode-First Marketplace + Charcoal Dark Mode**:
  - Crisp light marketplace aesthetic (`#FFFFFF` / `#F7F9FA`, `#1C1D1F` charcoal typography, restrained `#6D28D2` accents, rectangular course cards) as the default experience.
  - Full neutral Charcoal Dark Mode (`#1C1D1F` / `#2D2F31`), WCAG AAA High Contrast Mode, and Warm Low-Glare Paper Mode persisted in `localStorage`.
- **Unique Split-Screen Authentication (`/auth`, `/login`, `/signup`)**:
  - Student collaboration photography split-screen layout on the left paired with Sign In, Sign Up (with password strength indicator & accessibility preset selection), Forgot Password recovery, and Simplified Login mode on the right.
- **Image-Rich Homepage & 16-Course Catalogue (`/`, `/courses`)**:
  - Promotional Hero Carousel (*"Skills that move you forward"*), demonstration showcase partners bar, 12 Top Categories with photography, horizontal course carousels (Trending, Most Popular, Top-Rated, Recommended, Recently Added, Beginner-Friendly, Premium), real portrait testimonials (demonstration data), INR subscription tiers, and a *"Become an instructor"* showcase.
  - Udemy-style rectangular course cards with 16:9 `.jpg` course photography in `public/images/courses/`, `fallback-course.jpg` error fallback, hover course summary preview + `View Course` action, ratings, discounts, Bestseller/New/Accessible badges, search, multi-filter sidebar, and sorting.
- **Individual Verified YouTube Lessons & Learning Studio (`/course/:slug`, `/learn/:slug`)**:
  - Every course contains 3+ expandable modules totaling 89 unique curated lectures across 16 courses, each linked to its own unique YouTube URL (`Watch on YouTube` with `target="_blank" rel="noopener noreferrer"`).
  - Left-sidebar module/lesson checklist, `Mark as Complete` syncing progress in `localStorage`, timestamped transcripts, Web Speech API Read-Aloud playback, editable lesson notes, downloadable guides, interactive module quizzes, and student Q&A forum.
- **Student Workspace, Paths & Comparison (`/dashboard`, `/my-learning`, `/planner`, `/paths`, `/compare`)**:
  - Weekly activity tracking, learning streak counters, All / In Progress / Completed / Not Started / Wishlist tabs, Smart Study Planner goals/timetable, Structured Career Learning Paths, and Side-by-Side Course Comparison.
- **Course Completion & Verified Certificates (`/certificates`, `/certificates/:id`)**:
  - Certificates unlock exclusively upon reaching 100% completion across all required lessons, complete with unique certificate ID (`LA-2026-...`), verification lookup, printable view, PNG download, and in-browser **Download PDF** generation.
- **INR Subscription Plans (`/pricing`) & Cart (`/cart`)**:
  - Free, Student Plus, Premium, and Institution plans in INR with Monthly/Yearly billing toggles, feature matrix, and simulated checkout (distinct from one-time cart course purchases with demo coupons `LEARNABLE100` and `ACCESS2026`).
- **Accessibility Centre (`/accessibility` & Alt + A Drawer)**:
  - Font scaling (`90%–145%`), adjustable line spacing, Dyslexia-Friendly font (`Atkinson Hyperlegible`), Enhanced Focus Rings, Reduced Motion, Low-Bandwidth Mode, Simplified Learning Mode, keyboard shortcuts (`/` search, `Alt + A` Accessibility Centre), semantic landmarks, and screen-reader announcements.
- **Feedback, Instructor Studio & Role-Protected Admin Console (`/feedback`, `/instructor`, `/admin`)**:
  - Submit platform suggestions, instructor ratings, accessibility issue reports, or technical bugs; publish and manage instructor courses/modules/lessons/transcripts; inspect role-guarded Admin analytics and issue statuses.

## Local Setup & Scripts

```bash
npm install
npm run dev      # Start local Vite dev server (http://localhost:5173)
npm test         # Run Vitest + React Testing Library suite
npm run build    # Run TypeScript check (tsc --noEmit) and Vite production bundle (dist/)
npm run preview  # Preview built production bundle locally
```

## Demo Accounts (Local Persistent Storage)

Switch roles on `/auth` or via the Profile dropdown:
- **Student**: `alex.rivera@learnable.edu` (`LearnAble@2026`) or `maya.chen@learnable.edu` (`LearnAble@2026`)
- **Instructor**: `marcus.instructor@learnable.edu` (`LearnAble@2026`)
- **Admin**: `admin@learnable.edu` (`Admin@2026`)

## Deployment (GitHub + Vercel)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing**: Configured in [`vercel.json`](vercel.json) (`/* -> /index.html`).
- Note: No real payment processing or unconfigured OAuth logins are faked; social sign-in buttons are omitted where OAuth credentials are not configured, and showcase partner/testimonial blocks are labeled as Case Study 3 demonstration data.
