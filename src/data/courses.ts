import { Course, Lesson, TranscriptSegment } from '../types/lms';
import { getYouTubeWatchUrl } from '../utils/youtube';

function makeLesson(
  id: string,
  title: string,
  duration: string,
  durationMinutes: number,
  youtubeId: string,
  creator: string,
  summary: string,
  objectives: string[],
  transcriptLines: Array<[string, number, string, string?]>,
  options?: {
    isFreePreview?: boolean;
    quiz?: Lesson['quiz'];
    resources?: Lesson['resources'];
    captionStatus?: string;
  }
): Lesson {
  const transcript: TranscriptSegment[] = transcriptLines.map(([time, seconds, text, speaker]) => ({
    time,
    seconds,
    speaker: speaker || creator,
    text,
  }));

  return {
    id,
    title,
    duration,
    durationMinutes,
    youtubeId,
    youtubeUrl: youtubeId ? getYouTubeWatchUrl(youtubeId) : '',
    creator,
    captionStatus: options?.captionStatus || 'English Closed Captions (CC) & Full Transcript Available',
    isFreePreview: options?.isFreePreview,
    summary,
    objectives,
    transcript,
    quiz: options?.quiz,
    resources: options?.resources || [
      {
        title: `${title} — Study Summary`,
        type: 'PDF Guide',
        content: `${summary}\n\nKey Objectives:\n- ${objectives.join('\n- ')}`,
      },
    ],
  };
}

export const COURSES: Course[] = [
  {
    id: 'course-web-dev',
    slug: 'complete-web-development',
    title: 'Complete Web Development Bootcamp',
    subtitle:
      'Go from HTML & CSS foundations to interactive JavaScript DOM apps, REST APIs, and accessible full-stack builds.',
    description:
      'A structured full-stack web engineering curriculum across four hands-on modules: HTML semantics, CSS layout systems, JavaScript programming, and full-stack Express project delivery.',
    category: 'Web Development',
    level: 'Beginner',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 499,
    originalPrice: 1999,
    isFree: false,
    isBestseller: true,
    isTrending: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 5120,
    studentsEnrolled: 48200,
    totalHours: 14.5,
    thumbnailUrl: '/images/courses/web-dev.jpg',
    thumbnailAccent: '#783BFA',
    thumbnailSecondary: '#231347',
    accessibilityFeatures: [
      'Closed Captions',
      'Full Transcript',
      'Keyboard Friendly',
      'Screen Reader Verified',
      'Audio Summary',
    ],
    whatYouWillLearn: [
      'Build clean semantic HTML5 pages with accessible forms and tables',
      'Style responsive interfaces with CSS cascade, box model, and layouts',
      'Manipulate the DOM and handle async events in modern JavaScript',
      'Ship a complete full-stack project with Express routing and APIs',
    ],
    requirements: ['No prior programming experience required', 'Any modern web browser and code editor'],
    instructor: {
      name: 'Marcus Sterling',
      title: 'Principal Frontend Architect & Educator',
      bio: 'Marcus has led web platform engineering teams for over 11 years, mentoring learners across accessible frontend and full-stack architectures.',
      avatarInitials: 'MS',
      avatarColor: '#6D28D2',
      avatarUrl: '/images/avatars/instructor-1.jpg',
      rating: 4.9,
      studentsCount: 118400,
      coursesCount: 7,
    },
    sections: [
      {
        id: 'webdev-sec-1',
        title: 'Module 1: HTML Foundations & Semantic Structure',
        lessons: [
          makeLesson(
            'webdev-1',
            'Introduction to HTML & Document Landmarks',
            '42:00',
            42,
            'kUMe1FH4CHE',
            'freeCodeCamp / Dave Gray',
            'Learn HTML5 document anatomy, semantic landmarks (<header>, <main>, <nav>, <footer>), and meaningful text elements.',
            [
              'Write valid HTML5 boilerplate with accessible language metadata',
              'Use headings H1–H6 in logical outline order',
              'Structure landmark regions for keyboard and screen-reader navigation',
            ],
            [
              ['00:00', 0, 'Every great website starts with clean, semantic HTML markup that communicates meaning before CSS loads.'],
              ['14:15', 855, 'Using header, main, and footer landmarks lets screen readers jump directly to primary content.'],
            ],
            { isFreePreview: true }
          ),
          makeLesson(
            'webdev-2',
            'HTML Elements, Forms, Labels & Data Tables',
            '38:00',
            38,
            'UB1O30fR-EE',
            'Traversy Media',
            'Master accessible HTML forms, explicit label-for associations, semantic tables with <th> scopes, and validation attributes.',
            [
              'Connect every form input to a descriptive <label>',
              'Structure accessible tables using thead, tbody, and scope attributes',
              'Use native button and input types cleanly',
            ],
            [
              ['00:00', 0, 'Forms connect users to your application; pairing label for attributes ensures clicking or screen reading announces fields clearly.'],
              ['19:30', 1170, 'Use tables strictly for tabular data with th headers rather than visual page layout.'],
            ]
          ),
        ],
      },
      {
        id: 'webdev-sec-2',
        title: 'Module 2: CSS Styling, Box Model & Responsive Design',
        lessons: [
          makeLesson(
            'webdev-3',
            'CSS Selectors, Box Model & Visual Spacing',
            '20:15',
            20,
            '1PnVor36_40',
            'Web Dev Simplified',
            'Understand CSS specificity, padding vs. margin, border-box sizing, and readable color contrast.',
            [
              'Predict specificity across element, class, and ID selectors',
              'Apply box-sizing: border-box consistently',
              'Choose readable foreground and background contrast ratios',
            ],
            [
              ['00:00', 0, 'CSS controls presentation—from typography scale and dark themes to responsive card spacing.'],
              ['10:20', 620, 'Setting box-sizing: border-box keeps element dimensions intuitive when adding borders and padding.'],
            ]
          ),
        ],
      },
      {
        id: 'webdev-sec-3',
        title: 'Module 3: JavaScript Programming & DOM Manipulation',
        lessons: [
          makeLesson(
            'webdev-4',
            'JavaScript Variables, Functions & Arrays',
            '58:00',
            58,
            'W6NZfCO5SIk',
            'Programming with Mosh',
            'Build solid JavaScript foundations with const/let, arrays, objects, functions, and clean control flow.',
            [
              'Choose const and let appropriately',
              'Transform arrays cleanly with map, filter, and reduce',
              'Write pure, testable JavaScript functions',
            ],
            [
              ['00:00', 0, 'JavaScript powers interactivity across the browser—from form checks to video progress tracking.'],
              ['24:10', 1450, 'Prefer const by default and use arrow functions cleanly for array callbacks.'],
            ]
          ),
          makeLesson(
            'webdev-5',
            'DOM Manipulation, Events & Interactive UI',
            '45:00',
            45,
            'hdI2bqOjy3c',
            'Traversy Media',
            'Query DOM nodes safely, handle keyboard and click events, and update page elements dynamically.',
            [
              'Select and update DOM nodes cleanly',
              'Attach accessible event listeners without inline handlers',
              'Validate user input dynamically before submission',
            ],
            [
              ['00:00', 0, 'Connecting JavaScript event listeners turns static HTML documents into responsive applications.'],
              ['20:45', 1245, 'Always update aria-expanded or status regions when toggling dynamic UI drawers.'],
            ]
          ),
          makeLesson(
            'webdev-6',
            'Deep Dive JavaScript Algorithms & Practice',
            '65:00',
            65,
            'PkZNo7MFNFg',
            'freeCodeCamp.org',
            'Reinforce problem solving, string/array processing, recursion, and ES6 patterns.',
            [
              'Apply destructuring, template literals, and spread operators',
              'Debug runtime edge cases systematically',
            ],
            [
              ['00:00', 0, 'Practicing small algorithmic challenges builds the fluency needed for full-stack apps.'],
            ],
            {
              quiz: [
                {
                  id: 'q-webdev-6-1',
                  prompt: 'Which HTML element provides native keyboard activation for interactive in-page actions?',
                  options: ['<div>', '<button>', '<span>'],
                  correctIndex: 1,
                  explanation: 'Native <button> supports Tab focus, Enter, and Spacebar activation automatically.',
                },
              ],
            }
          ),
        ],
      },
      {
        id: 'webdev-sec-4',
        title: 'Module 4: Final Full-Stack Project & Deployment',
        lessons: [
          makeLesson(
            'webdev-7',
            'Project Architecture & Express Routing',
            '35:00',
            35,
            'L72fhGm1tfE',
            'Traversy Media',
            'Structure backend Express routes and static asset delivery for your capstone web project.',
            ['Initialize Express servers cleanly', 'Organize route controllers and middleware'],
            [['00:00', 0, 'Now let us wire our frontend interface to an Express backend server.']]
          ),
          makeLesson(
            'webdev-8',
            'REST API Development & Testing Endpoints',
            '36:00',
            36,
            'fgTGADljAeg',
            'Web Dev Simplified',
            'Build CRUD JSON endpoints, validate request bodies, and test API routes end to end.',
            ['Return accurate HTTP status codes', 'Test GET, POST, PATCH, and DELETE workflows'],
            [['00:00', 0, 'Clean REST API contracts make frontend state updates predictable and reliable.']]
          ),
          makeLesson(
            'webdev-9',
            'Final Full-Stack Integration & Output Walkthrough',
            '55:00',
            55,
            'Oe421EPjeBE',
            'freeCodeCamp / John Smilga',
            'Integrate backend persistence, frontend workflows, and production build checks for final delivery.',
            ['Verify full end-to-end flows', 'Prepare production-ready builds'],
            [['00:00', 0, 'Congratulations on reaching the final integration module! Let us verify every component end to end.']],
            {
              quiz: [
                {
                  id: 'q-webdev-9-1',
                  prompt: 'Why should REST APIs return structured JSON error messages alongside HTTP status codes?',
                  options: [
                    'So accessible frontend forms can announce clear corrective guidance to users',
                    'To bypass browser security headers',
                    'To disable CSS stylesheets',
                  ],
                  correctIndex: 0,
                  explanation: 'Structured API errors enable accessible UI status alerts and field-level error explanations.',
                },
              ],
            }
          ),
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-webdev-1',
        authorName: 'Rohan Sharma',
        authorRole: 'Junior Web Developer (Demo)',
        rating: 5,
        createdAt: '2026-11-18',
        comment: 'The 4-module progression from HTML semantics all the way to full-stack Express made everything click.',
        helpfulCount: 38,
      },
    ],
  },
  {
    id: 'course-react-ts',
    slug: 'modern-react-typescript-accessible-apps',
    title: 'Modern React & TypeScript: Build Accessible Web Apps',
    subtitle:
      'Master React hooks, TypeScript strictness, component architecture, and WCAG-ready state patterns from scratch.',
    description:
      'Build resilient, type-safe React applications with confidence. Progress from core JSX and component composition through useState, useEffect, useContext, useReducer, and full TypeScript integration.',
    category: 'Web Development',
    level: 'All Levels',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'November 2026',
    price: 0,
    originalPrice: 1499,
    isFree: true,
    isBestseller: true,
    isTrending: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 4280,
    studentsEnrolled: 41850,
    totalHours: 6.5,
    thumbnailUrl: '/images/courses/react-ts.jpg',
    thumbnailAccent: '#5624D0',
    thumbnailSecondary: '#1E6055',
    accessibilityFeatures: [
      'Closed Captions',
      'Full Transcript',
      'Keyboard Friendly',
      'Screen Reader Verified',
      'Audio Summary',
    ],
    whatYouWillLearn: [
      'Architect reusable React components with strict TypeScript interfaces and generics',
      'Manage complex local and shared UI state using useState, useReducer, and useContext',
      'Prevent stale closures and infinite effect loops in useEffect data pipelines',
      'Design keyboard-accessible forms, focus restoration, and polite ARIA status updates',
    ],
    requirements: ['Basic familiarity with HTML, CSS, and modern JavaScript (ES6+)'],
    instructor: {
      name: 'Marcus Sterling',
      title: 'Principal Frontend Architect & React Educator',
      bio: 'Marcus has led frontend platform teams for 11 years, mentoring engineers in React architecture and accessible design systems.',
      avatarInitials: 'MS',
      avatarColor: '#5624D0',
      avatarUrl: '/images/avatars/instructor-1.jpg',
      rating: 4.9,
      studentsCount: 118400,
      coursesCount: 7,
    },
    sections: [
      {
        id: 'react-sec-1',
        title: 'Module 1: React Foundations & Component Thinking',
        lessons: [
          makeLesson(
            'react-1',
            'React Architecture, Virtual DOM & First Components',
            '18:40',
            19,
            'SqcY0GlETPk',
            'Programming with Mosh',
            'Understand why React exists, how declarative UI updates work, and how to structure accessible semantic JSX components.',
            [
              'Set up a modern React project and inspect the component tree',
              'Compose declarative JSX using semantic HTML elements',
              'Pass typed props cleanly between parent and child components',
            ],
            [
              ['00:00', 0, 'Welcome to React! Today we look at how declarative UI replaces brittle imperative DOM manipulation.'],
              ['04:12', 252, 'Notice how each component encapsulates markup, logic, and clear semantic boundaries such as button and nav.'],
              ['09:30', 570, 'Props flow downward in one predictable direction, making UI state dramatically easier to debug and test.'],
            ],
            { isFreePreview: true }
          ),
          makeLesson(
            'react-2',
            'Rapid React Mental Model: Props, Events & Lists',
            '27:15',
            27,
            'hQAHSlTtcmY',
            'Web Dev Simplified',
            'Walk through interactive event handling, stable list keys, and breaking a real interface into focused components.',
            [
              'Render dynamic arrays with stable unique keys rather than array indices',
              'Connect accessible form labels and click/submit handlers',
              'Lift shared state to the lowest common ancestor cleanly',
            ],
            [
              ['00:00', 0, 'Let us build an interactive list widget from scratch to see React data flow in action.'],
              ['08:45', 525, 'Every list item requires a deterministic key prop so React preserves input focus and DOM identity across updates.'],
            ],
            { isFreePreview: true }
          ),
        ],
      },
      {
        id: 'react-sec-2',
        title: 'Module 2: Core Hooks & Predictable State Management',
        lessons: [
          makeLesson(
            'react-3',
            'Mastering useState & Functional State Updates',
            '15:12',
            15,
            'O6P86uwfdR0',
            'Web Dev Simplified',
            'Avoid stale-closure bugs with functional updaters, lazy initialization, and clean object state updates.',
            [
              'Differentiate direct state values from functional prev => next updates',
              'Use lazy initializers for initial state reads from localStorage',
            ],
            [
              ['00:00', 0, 'useState is the workhorse hook of React, yet subtle bugs occur when consecutive updates rely on stale closures.'],
              ['06:15', 375, 'Passing a callback prev => prev + 1 guarantees React always computes from the latest queued state value.'],
            ],
            {
              quiz: [
                {
                  id: 'q-react-3-1',
                  prompt: 'Why should you use setCount(prev => prev + 1) instead of setCount(count + 1) inside consecutive updates?',
                  options: [
                    'It skips re-rendering the component completely',
                    'It guarantees each update receives the latest queued state rather than a stale closure value',
                    'It automatically persists state into localStorage',
                  ],
                  correctIndex: 1,
                  explanation: 'Functional updates read the most recent state queued during the batch, preventing lost increments.',
                },
                {
                  id: 'q-react-3-2',
                  prompt: 'How do you make an expensive initial useState calculation run only on the first render?',
                  options: [
                    'Pass a lazy initializer function: useState(() => computeInitial())',
                    'Wrap useState inside an if statement',
                    'Call useState inside a setTimeout callback',
                  ],
                  correctIndex: 0,
                  explanation: 'React executes a function passed to useState only once during initial mount.',
                },
              ],
            }
          ),
          makeLesson(
            'react-4',
            'Side Effects, Cleanup & Dependencies with useEffect',
            '13:20',
            13,
            '0ZJgIjIuY7U',
            'Web Dev Simplified',
            'Synchronize components with browser APIs, event listeners, and async fetches safely using dependency arrays.',
            ['Understand dependency arrays cleanly', 'Clean up keyboard listeners and timers on unmount'],
            [
              ['00:00', 0, 'useEffect lets your component synchronize with external systems outside React rendering.'],
              ['05:30', 330, 'Always return a cleanup function whenever you register window event listeners or intervals.'],
            ]
          ),
          makeLesson(
            'react-5',
            'Sharing Global Theme & Auth State with useContext',
            '13:05',
            13,
            '5LrDIWkK_Bc',
            'Web Dev Simplified',
            'Eliminate prop drilling cleanly for accessibility themes, localization, and learner authentication using React Context.',
            ['Create strongly typed Context Providers', 'Pair every Context with a safe custom hook'],
            [
              ['00:00', 0, 'Prop drilling becomes painful once global themes, auth sessions, or accessibility preferences span dozens of components.'],
            ]
          ),
          makeLesson(
            'react-6',
            'Scaling Complex Transitions with useReducer',
            '20:15',
            20,
            'kK_Wtkizcrw',
            'Web Dev Simplified',
            'Model deterministic state machines for multi-step enrollments, quizzes, and accessible toast queues.',
            ['Replace tangled boolean flags with explicit reducer action types', 'Write unit-testable reducers'],
            [
              ['00:00', 0, 'When multiple states change together—like cart items, loading banners, and error states—useReducer shines.'],
            ]
          ),
        ],
      },
      {
        id: 'react-sec-3',
        title: 'Module 3: TypeScript Mastery & Full React+TS Project',
        lessons: [
          makeLesson(
            'react-7',
            'TypeScript Essentials: Interfaces, Unions & Generics',
            '48:00',
            48,
            'BwuLxPH8IDs',
            'Academind',
            'Build rock-solid static type safety with union types, type narrowing, interfaces, and reusable generic helpers.',
            ['Model domain entities with TypeScript interfaces', 'Use union types and type guards cleanly'],
            [
              ['00:00', 0, 'TypeScript catches entire categories of bugs at compile time before your learners ever load the page.'],
            ]
          ),
          makeLesson(
            'react-8',
            'End-to-End React & TypeScript Application Build',
            '58:30',
            59,
            'FJDVKeh7RJI',
            'freeCodeCamp / Roadside Coder',
            'Tie together typed props, ref typing, reducer state, and keyboard-friendly interactions in a complete React + TypeScript build.',
            ['Type React event handlers and refs accurately', 'Ship cleanly with zero strict-mode warnings'],
            [
              ['00:00', 0, 'Now we bring React hooks and TypeScript strict mode together in a complete interactive application.'],
            ],
            {
              quiz: [
                {
                  id: 'q-react-8-1',
                  prompt: 'Which TypeScript feature ensures all action cases in a reducer switch statement are handled?',
                  options: [
                    'Discriminated union types with strict exhaustive checking',
                    'Using the any type on action payloads',
                    'Disabling strictNullChecks',
                  ],
                  correctIndex: 0,
                  explanation: 'Discriminated unions narrow each action payload inside switch cases and flag unhandled variants.',
                },
              ],
            }
          ),
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-react-1',
        authorName: 'Priya Nair',
        authorRole: 'Frontend Developer (Demo)',
        rating: 5,
        createdAt: '2026-10-28',
        comment: 'Clear progression from plain React state to TypeScript union actions. Lesson transcripts made reviewing effortless.',
        helpfulCount: 42,
      },
    ],
  },
  {
    id: 'course-accessibility',
    slug: 'web-accessibility-wcag-masterclass',
    title: 'Web Accessibility (WCAG 2.2) & Inclusive UI Masterclass',
    subtitle:
      'Design and engineer WCAG 2.2 AA compliant web applications with semantic HTML, ARIA, keyboard focus, and screen-reader testing.',
    description:
      'Learn how to build digital products that empower every learner regardless of vision, hearing, motor, or cognitive differences across W3C WCAG standards, semantic HTML, keyboard navigation, ARIA, screen readers, and color contrast audits.',
    category: 'Accessibility & Inclusive Design',
    level: 'Beginner',
    language: 'English (Captions, Transcripts & Audio Summaries)',
    lastUpdated: 'November 2026',
    price: 0,
    originalPrice: 1299,
    isFree: true,
    isBestseller: true,
    isTrending: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 3640,
    studentsEnrolled: 35920,
    totalHours: 4.5,
    thumbnailUrl: '/images/courses/accessibility.jpg',
    thumbnailAccent: '#1E6055',
    thumbnailSecondary: '#5624D0',
    accessibilityFeatures: [
      'Closed Captions',
      'Full Transcript',
      'Keyboard Friendly',
      'Screen Reader Verified',
      'Audio Summary',
    ],
    whatYouWillLearn: [
      'Apply the four WCAG POUR principles (Perceivable, Operable, Understandable, Robust)',
      'Replace clickable divs with accessible native HTML landmarks and interactive controls',
      'Manage keyboard focus cleanly in modals, drawers, and single-page route transitions',
      'Verify contrast ratios, screen reader announcements, and live regions with DevTools',
    ],
    requirements: ['Basic understanding of HTML and CSS'],
    instructor: {
      name: 'Dr. Elena Vance',
      title: 'WCAG Invited Expert & Inclusive Design Lead',
      bio: 'Dr. Elena Vance has consulted on inclusive education portals and open-source design systems for over 12 years.',
      avatarInitials: 'EV',
      avatarColor: '#1E6055',
      avatarUrl: '/images/avatars/instructor-2.jpg',
      rating: 4.95,
      studentsCount: 92300,
      coursesCount: 5,
    },
    sections: [
      {
        id: 'a11y-sec-1',
        title: 'Module 1: Accessibility Foundations & Semantic HTML',
        lessons: [
          makeLesson(
            'a11y-1',
            'Introduction to Web Accessibility & W3C Standards',
            '08:25',
            9,
            '20SHvU2PKsM',
            'W3C Web Accessibility Initiative (WAI)',
            'Discover how diverse learners experience the web and how W3C WCAG standards guide inclusive engineering.',
            ['Understand visual, auditory, motor, and cognitive accessibility needs', 'Explore the four POUR principles'],
            [
              ['00:00', 0, 'The web is fundamentally designed to work for all people, whatever their hardware, software, language, or ability.'],
            ],
            { isFreePreview: true }
          ),
          makeLesson(
            'a11y-2',
            'The Accessibility Tree & Assistive Tech Mindset',
            '06:45',
            7,
            'HtTyRajRuyY',
            'Chrome for Developers (A11ycasts)',
            'See how browsers translate the DOM into the Accessibility Tree consumed by screen readers and voice software.',
            ['Inspect the Accessibility Tree in DevTools', 'Understand Role, Name, State, and Value'],
            [
              ['00:00', 0, 'Welcome to A11ycasts! Understanding accessibility starts with seeing how assistive technology interprets your markup.'],
            ],
            { isFreePreview: true }
          ),
          makeLesson(
            'a11y-3',
            'Semantic Controls & Native Buttons ("Just Use Button")',
            '07:30',
            8,
            'CZGqnp06DnI',
            'Chrome for Developers (A11ycasts)',
            'Learn why native <button> and <a href> elements deliver focusability, keyboard activation, and semantics out of the box.',
            ['Distinguish navigation links from action buttons', 'Style native buttons without stripping focus rings'],
            [
              ['00:00', 0, 'Every time you wire an onClick handler onto a div, you take on responsibility for tabindex, Enter, Spacebar, and ARIA roles.'],
            ],
            {
              quiz: [
                {
                  id: 'q-a11y-3-1',
                  prompt: 'Which two keys activate a native HTML <button> element by default?',
                  options: ['Enter and Spacebar', 'Escape and Tab', 'Up Arrow and PageDown'],
                  correctIndex: 0,
                  explanation: 'Native buttons trigger click actions on both Enter and Spacebar automatically.',
                },
                {
                  id: 'q-a11y-3-2',
                  prompt: 'When should you use an <a href> instead of a <button>?',
                  options: ['When toggling a dropdown menu', 'When navigating to a URL or page route', 'When submitting an inline modal action'],
                  correctIndex: 1,
                  explanation: 'Links navigate between destinations; buttons trigger actions.',
                },
              ],
            }
          ),
        ],
      },
      {
        id: 'a11y-sec-2',
        title: 'Module 2: Keyboard Focus & WAI-ARIA Patterns',
        lessons: [
          makeLesson(
            'a11y-4',
            'Keyboard Navigation, Tab Order & Focus Management',
            '11:15',
            11,
            'z8xUCzToff8',
            'Chrome for Developers',
            'Engineer logical DOM tab order, visible :focus-visible rings, skip links, and accessible modal focus restoration.',
            ['Audit Tab and Shift+Tab flow', 'Implement Skip to Main Content links on every route'],
            [['00:00', 0, 'Keyboard users rely on logical DOM order and unmistakable focus rings to orient themselves on every page.']]
          ),
          makeLesson(
            'a11y-5',
            'WAI-ARIA Roles, States & Live Regions Explained',
            '09:50',
            10,
            'g9Qff0b-lHk',
            'Chrome for Developers (A11ycasts)',
            'Master the five rules of ARIA, aria-expanded, aria-controls, and polite aria-live announcements.',
            ['Apply the first rule of ARIA', 'Announce dynamic updates with aria-live="polite"'],
            [['00:00', 0, 'ARIA gives us attributes to describe custom widgets—like tabs, accordions, and live status banners.']]
          ),
        ],
      },
      {
        id: 'a11y-sec-3',
        title: 'Module 3: Screen Readers, Contrast & Complete Audits',
        lessons: [
          makeLesson(
            'a11y-6',
            'Screen Reader Testing Basics with VoiceOver',
            '08:15',
            8,
            '5R-6WvAihms',
            'Chrome for Developers (A11ycasts)',
            'Learn hands-on screen reader navigation by landmarks, headings, and interactive form controls.',
            ['Navigate pages by heading levels and landmarks', 'Catch unlabeled icon buttons early'],
            [['00:00', 0, 'Testing directly with a screen reader reveals friction that visual inspection alone never catches.']]
          ),
          makeLesson(
            'a11y-7',
            'Color Contrast Ratios & Visual Accessibility',
            '08:40',
            9,
            'LBmLspdAtxM',
            'Chrome for Developers (A11ycasts)',
            'Verify 4.5:1 normal text and 3:1 large text contrast ratios and support High Contrast themes.',
            ['Measure WCAG AA and AAA contrast', 'Pair icons and labels rather than relying on color alone'],
            [['00:00', 0, 'Low contrast text creates immediate reading fatigue; WCAG AA requires at least 4.5:1 for body text.']]
          ),
          makeLesson(
            'a11y-8',
            'Complete Accessibility Audit Checklist (A11ycasts #11)',
            '09:20',
            9,
            'cOmehxAU_4s',
            'Chrome for Developers (A11ycasts)',
            'Run a repeatable 10-minute accessibility audit combining keyboard walkthroughs and screen-reader verification.',
            ['Execute manual keyboard and 200% zoom audits', 'Combine automated checks with manual verification'],
            [['00:00', 0, 'Whenever auditing a new page, start with the keyboard: unplug the mouse and tab through every control.']],
            {
              quiz: [
                {
                  id: 'q-a11y-8-1',
                  prompt: 'What is the minimum WCAG 2.2 AA contrast ratio for standard body text?',
                  options: ['2.0 : 1', '4.5 : 1', '10.0 : 1'],
                  correctIndex: 1,
                  explanation: 'WCAG AA requires 4.5:1 for normal text and 3:1 for large text.',
                },
              ],
            }
          ),
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-a11y-1',
        authorName: 'Alex Rivera',
        authorRole: 'Frontend Engineer (Demo)',
        rating: 5,
        createdAt: '2026-10-15',
        comment: 'Essential training. The Just Use Button and VoiceOver walkthroughs immediately improved our UI components.',
        helpfulCount: 64,
      },
    ],
  },
  {
    id: 'course-css',
    slug: 'css-grid-flexbox-architecture',
    title: 'CSS Grid, Flexbox & Responsive Architecture',
    subtitle:
      'Build adaptive, fluid, zero-overflow layouts for desktop, tablet, and 200% zoom using modern CSS Grid and Flexbox.',
    description:
      'Master the mental models behind Flexbox, CSS Grid, and Container Queries to ship intrinsic responsive layouts that stay legible at any zoom level.',
    category: 'UI/UX Design',
    level: 'All Levels',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'October 2026',
    price: 399,
    originalPrice: 1499,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.8,
    reviewCount: 2150,
    studentsEnrolled: 19400,
    totalHours: 4.2,
    thumbnailUrl: '/images/courses/css.jpg',
    thumbnailAccent: '#8710D8',
    thumbnailSecondary: '#1C1D1F',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Decide instinctively between 1-dimensional Flexbox and 2-dimensional CSS Grid',
      'Create fluid responsive card grids with repeat(auto-fit, minmax())',
      'Support 200% browser zoom and high-scale accessibility font sizing gracefully',
    ],
    requirements: ['Basic familiarity with HTML tags and CSS selectors'],
    instructor: {
      name: 'Claire Lindqvist',
      title: 'Staff UI Engineer & Design Systems Lead',
      bio: 'Claire specializes in resilient CSS architecture, intrinsic responsive typography, and multi-theme design tokens.',
      avatarInitials: 'CL',
      avatarColor: '#8710D8',
      avatarUrl: '/images/avatars/instructor-4.jpg',
      rating: 4.8,
      studentsCount: 48200,
      coursesCount: 4,
    },
    sections: [
      {
        id: 'css-sec-1',
        title: 'Module 1: Modern CSS & Flexbox Mastery',
        lessons: [
          makeLesson('css-1', 'Modern CSS Foundations, Box Model & Cascade', '24:00', 24, 'yfoY53QXEnI', 'Traversy Media', 'Solidify selectors, specificity, border-box sizing, and custom CSS variables.', ['Use CSS variables for dark/light themes'], [['00:00', 0, 'Custom properties let us switch entire color palettes—such as Dark Mode or High Contrast—in one attribute change.']], { isFreePreview: true }),
          makeLesson('css-2', 'Flexbox Essentials: Main Axis, Cross Axis & Alignment', '20:10', 20, 'JJSoEo8JSnc', 'Traversy Media', 'Build aligned navbars, toolbars, and media cards effortlessly.', ['Control flex alignment and gap cleanly'], [['00:00', 0, 'Flexbox excels whenever items flow along a single row or column axis.']]),
          makeLesson('css-3', 'Deep Dive into Flex Grow, Shrink & Basis', '22:45', 23, 'u044iM9xsWU', 'Kevin Powell', 'Understand how flex items negotiate available space without overflowing.', ['Prevent overflowing flex children with min-width: 0'], [['00:00', 0, 'Setting min-width: 0 lets long titles wrap cleanly instead of pushing containers past the viewport edge.']]),
        ],
      },
      {
        id: 'css-sec-2',
        title: 'Module 2: CSS Grid Systems',
        lessons: [
          makeLesson('css-4', 'CSS Grid Crash Course: Columns, Rows & Areas', '28:30', 29, '0xMQfnTU6oo', 'Traversy Media', 'Design full page shells and sticky sidebars in crisp CSS Grid rules.', ['Define fr tracks and named template areas'], [['00:00', 0, 'CSS Grid lets the parent container orchestrate both rows and columns simultaneously.']]),
          makeLesson('css-5', 'Modern Grid Patterns: Auto-Fit, Minmax & Subgrid', '21:20', 21, 'rg7Fvvl3taU', 'Kevin Powell', 'Write self-adjusting responsive course grids without brittle media queries.', ['Master repeat(auto-fit, minmax(280px, 1fr))'], [['00:00', 0, 'Auto-fit and minmax let your course catalog automatically adapt across screen sizes.']]),
        ],
      },
      {
        id: 'css-sec-3',
        title: 'Module 3: Responsive & Container Query Architecture',
        lessons: [
          makeLesson('css-6', 'Flexbox vs. Grid: Choosing the Right Layout Tool', '16:30', 17, '3elGSZSWTbM', 'Kevin Powell', 'Compare real-world UI components side by side.', ['Combine Grid page shells with Flexbox components'], [['00:00', 0, 'Combining Grid at the page shell level and Flexbox inside cards gives you the best of both systems.']]),
          makeLesson('css-7', 'Responsive Design Made Easy & Zoom-Safe CSS', '19:50', 20, 'bn-DQCifeQQ', 'Kevin Powell', 'Design layouts that support fluid units and 200% zoom readability.', ['Use rem units so scaled text stays legible'], [['00:00', 0, 'Using rem units ensures learners who increase font size see every component scale harmoniously.']]),
          makeLesson('css-8', 'Container Queries Basics & Component Adaptation', '14:40', 15, '2rlWBZ17Wes', 'Kevin Powell', 'Build truly modular components that adapt based on parent container width.', ['Configure @container rules safely'], [['00:00', 0, 'Container queries let cards adapt to sidebar or main-column space independently of viewport width.']], {
            quiz: [{
              id: 'q-css-8-1',
              prompt: 'Why should CSS prefer min-height and rem units over fixed px heights on cards?',
              options: ['Fixed pixel heights prevent animations', 'Text stays readable without clipping when learners scale font size', 'Rem units disable Flexbox'],
              correctIndex: 1,
              explanation: 'WCAG Text Resize requires containers to grow naturally when font sizes increase.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-css-1', authorName: 'Liam Gallagher', authorRole: 'Product Engineer (Demo)', rating: 5, createdAt: '2026-10-19', comment: 'The Flexbox vs Grid mental model finally clicked.', helpfulCount: 19 }],
  },
  {
    id: 'course-java',
    slug: 'java-programming-for-beginners',
    title: 'Java Programming for Beginners: Core to OOP',
    subtitle:
      'Build rock-solid Java skills covering JVM fundamentals, object-oriented design, collections, and clean backend code.',
    description:
      'Start from your first Hello World in Java and advance through strong static typing, loops, methods, classes, inheritance, interfaces, and exception handling across three progressive modules.',
    category: 'Java Programming',
    level: 'Beginner',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 0,
    originalPrice: 1299,
    isFree: true,
    isNew: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.8,
    reviewCount: 2740,
    studentsEnrolled: 29100,
    totalHours: 8.5,
    thumbnailUrl: '/images/courses/java.jpg',
    thumbnailAccent: '#B45309',
    thumbnailSecondary: '#2C1428',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Write clean, strongly typed Java programs with primitives, strings, and arrays',
      'Model real-world entities with classes, constructors, encapsulation, and inheritance',
      'Use Java Collections, generics, and exception handling reliably',
    ],
    requirements: ['No prior Java experience required'],
    instructor: {
      name: 'Vikram Deshmukh',
      title: 'Senior Java Systems Architect',
      bio: 'Vikram teaches enterprise Java, JVM performance, and clean object-oriented design to university cohorts and engineers.',
      avatarInitials: 'VD',
      avatarColor: '#B45309',
      avatarUrl: '/images/avatars/instructor-3.jpg',
      rating: 4.85,
      studentsCount: 54000,
      coursesCount: 4,
    },
    sections: [
      {
        id: 'java-sec-1',
        title: 'Module 1: Java Syntax & Control Flow',
        lessons: [
          makeLesson('java-1', 'Java Setup, JVM & Core Syntax Essentials', '45:00', 45, 'eIrMbAQSU34', 'Programming with Mosh', 'Install the JDK, understand bytecode and JVM execution, and write clean typed variables.', ['Compile and run Java programs', 'Use primitive types and String methods cleanly'], [['00:00', 0, 'Java compiles into portable bytecode executed securely across platforms by the JVM.']], { isFreePreview: true }),
          makeLesson('java-2', 'Conditionals, Loops & Modular Methods', '52:00', 52, 'A74TOX803D0', 'freeCodeCamp.org', 'Master switch expressions, for/while loops, arrays, and reusable Java methods.', ['Decompose problems into typed methods', 'Avoid off-by-one loop bugs'], [['00:00', 0, 'Structured methods keep your Java classes clean, testable, and easy to maintain.']]),
        ],
      },
      {
        id: 'java-sec-2',
        title: 'Module 2: Object-Oriented Programming (OOP)',
        lessons: [
          makeLesson('java-3', 'Classes, Objects, Encapsulation & Inheritance', '60:00', 60, 'xk4_1vDrzzo', 'Bro Code', 'Model domains using private fields, constructors, getters/setters, and class hierarchies.', ['Protect object invariants with encapsulation', 'Apply polymorphism via interfaces'], [['00:00', 0, 'Encapsulation hides internal state behind clear public method contracts.']]),
          makeLesson('java-4', 'Interfaces, Collections & Exception Handling', '48:00', 48, '8cm1x4bC610', 'Telusko', 'Work with ArrayList, HashMap, try/catch/finally, and checked vs. unchecked exceptions.', ['Choose ArrayList vs HashMap', 'Handle runtime errors gracefully'], [['00:00', 0, 'Java Collections provide battle-tested lists, sets, and maps for everyday engineering.']]),
        ],
      },
      {
        id: 'java-sec-3',
        title: 'Module 3: Modern Java Features & Streams',
        lessons: [
          makeLesson('java-5', 'Modern Java 8+ Lambdas, Streams & Clean Code', '55:00', 55, 'grEKMHGYyns', 'freeCodeCamp / Marcus Biel', 'Write expressive data pipelines with Java lambdas, Optionals, and the Stream API.', ['Filter and transform collections cleanly with Streams', 'Prevent NullPointerException with Optional'], [['00:00', 0, 'Streams and lambdas let you express collection transformations declaratively.']], {
            quiz: [{
              id: 'q-java-5-1',
              prompt: 'Which OOP principle hides internal class state and exposes controlled access through methods?',
              options: ['Encapsulation', 'Recursion', 'Compilation'],
              correctIndex: 0,
              explanation: 'Encapsulation keeps fields private and validates mutations inside public methods.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-java-1', authorName: 'Ananya Verma', authorRole: 'CS Undergrad (Demo)', rating: 5, createdAt: '2026-11-21', comment: 'Super clear OOP module and great transcript explanations.', helpfulCount: 22 }],
  },
  {
    id: 'course-python-ds',
    slug: 'python-programming-data-science',
    title: 'Python Programming & Data Science Mastery',
    subtitle:
      'Learn Python from scratch and advance into NumPy, Pandas data analysis, and Matplotlib visualization.',
    description:
      'Build real programming confidence in Python across core syntax, functions, NumPy vectorized arrays, Pandas DataFrames, and exploratory Matplotlib visualizations.',
    category: 'Python Programming',
    level: 'Beginner',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'November 2026',
    price: 599,
    originalPrice: 1999,
    isBestseller: true,
    isTrending: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.8,
    reviewCount: 3190,
    studentsEnrolled: 28750,
    totalHours: 7.5,
    thumbnailUrl: '/images/courses/python-ds.jpg',
    thumbnailAccent: '#2563EB',
    thumbnailSecondary: '#122240',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Write clean Python functions, loops, and comprehensions for automation and data pipelines',
      'Perform fast vectorized math with NumPy arrays and broadcasting',
      'Clean, filter, merge, and aggregate real-world CSV tables using Pandas DataFrames',
      'Build accessible colorblind-safe charts with Matplotlib',
    ],
    requirements: ['No prior Python or statistics background required'],
    instructor: {
      name: 'Dr. Aris Thorne',
      title: 'Lead Data Scientist & Python Educator',
      bio: 'Dr. Aris Thorne teaches applied Python, analytics, and accessible data visualization.',
      avatarInitials: 'AT',
      avatarColor: '#2563EB',
      avatarUrl: '/images/avatars/instructor-5.jpg',
      rating: 4.8,
      studentsCount: 74100,
      coursesCount: 6,
    },
    sections: [
      {
        id: 'py-sec-1',
        title: 'Module 1: Python Core Programming',
        lessons: [
          makeLesson('py-1', 'Python Core Fundamentals for Engineers', '45:00', 45, 'rfscVS0vtbw', 'freeCodeCamp.org', 'Master Python variables, lists, dictionaries, functions, and file handling.', ['Work with lists, dicts, and loops'], [['00:00', 0, 'Python’s clean syntax makes it universal for scripting, backend APIs, and data analysis.']], { isFreePreview: true }),
          makeLesson('py-2', 'Python Object-Oriented & Automation Patterns', '50:00', 50, '_uQrJ0TkZlc', 'Programming with Mosh', 'Practice modules, classes, error handling, and real-world Python scripting.', ['Structure reusable Python modules cleanly'], [['00:00', 0, 'Modules and virtual environments keep Python projects isolated and reproducible.']]),
        ],
      },
      {
        id: 'py-sec-2',
        title: 'Module 2: NumPy & Pandas Data Manipulation',
        lessons: [
          makeLesson('py-3', 'Fast Array Computing & Broadcasting with NumPy', '35:20', 35, 'QUT1VHiLmmI', 'Keith Galli / freeCodeCamp', 'Replace slow Python loops with vectorized NumPy arrays.', ['Use boolean masking and slicing rapidly'], [['00:00', 0, 'NumPy executes matrix operations in optimized C routines.']]),
          makeLesson('py-4', 'Data Wrangling & GroupBy Aggregations in Pandas', '38:45', 39, 'vmEHCJofslg', 'Keith Galli', 'Load CSV tables, filter rows, and compute summary groupby metrics.', ['Filter with .loc and summarize with groupby()'], [['00:00', 0, 'Always inspect df.info() and df.describe() first to catch missing values.']]),
        ],
      },
      {
        id: 'py-sec-3',
        title: 'Module 3: Visualization & Exploratory Pipelines',
        lessons: [
          makeLesson('py-5', 'Data Storytelling & Accessible Charts in Matplotlib', '32:10', 32, '3Xc3CA655Y4', 'freeCodeCamp.org', 'Create line charts, bar comparisons, and histograms with accessible palettes.', ['Choose colorblind-safe palettes and clear labels'], [['00:00', 0, 'Pair markers or patterns alongside colors so charts remain clear for everyone.']]),
          makeLesson('py-6', 'End-to-End Exploratory Data Analysis Pipeline', '48:15', 48, 'r-uOLxNrNk8', 'freeCodeCamp.org', 'Combine NumPy, Pandas, and visualization to clean noisy datasets.', ['Clean duplicates, nulls, and outliers systematically'], [['00:00', 0, 'Checking outliers before computing averages protects reports from skewed conclusions.']], {
            quiz: [{
              id: 'q-py-6-1',
              prompt: 'Why should data visualizations pair distinct markers or direct labels with color?',
              options: ['So colorblind learners and grayscale prints remain fully readable', 'To slow down Matplotlib rendering', 'To delete Pandas columns'],
              correctIndex: 0,
              explanation: 'WCAG Use of Color ensures meaning is never communicated by color alone.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-py-1', authorName: 'Sofia Martinez', authorRole: 'Business Analyst (Demo)', rating: 5, createdAt: '2026-11-01', comment: 'Practical from start to finish.', helpfulCount: 31 }],
  },
  {
    id: 'course-dsa',
    slug: 'data-structures-and-algorithms',
    title: 'Data Structures and Algorithms Mastery',
    subtitle:
      'Crack technical interviews and write fast software with Big-O analysis, linked lists, trees, graphs, and dynamic programming.',
    description:
      'Master foundational and advanced data structures across three structured modules: Complexity & Linear Structures, Trees & Graphs, and Sorting & Interview Problem Solving.',
    category: 'Data Structures and Algorithms',
    level: 'Intermediate',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 699,
    originalPrice: 2499,
    isBestseller: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 3420,
    studentsEnrolled: 24600,
    totalHours: 11.0,
    thumbnailUrl: '/images/courses/dsa.jpg',
    thumbnailAccent: '#6D28D9',
    thumbnailSecondary: '#1B1136',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Analyze time and space complexity accurately using Big-O notation',
      'Implement stacks, queues, linked lists, hash tables, and binary search trees',
      'Solve graph traversal (BFS/DFS), shortest paths, and dynamic programming problems',
    ],
    requirements: ['Basic familiarity with at least one programming language (Java, Python, or JavaScript)'],
    instructor: {
      name: 'Vikram Deshmukh',
      title: 'Algorithms Coach & Senior Architect',
      bio: 'Vikram has coached hundreds of engineers through systems and algorithmic problem solving.',
      avatarInitials: 'VD',
      avatarColor: '#6D28D9',
      avatarUrl: '/images/avatars/instructor-3.jpg',
      rating: 4.9,
      studentsCount: 54000,
      coursesCount: 4,
    },
    sections: [
      {
        id: 'dsa-sec-1',
        title: 'Module 1: Big-O Complexity & Linear Structures',
        lessons: [
          makeLesson('dsa-1', 'Big-O Analysis, Arrays, Linked Lists & Stacks', '42:00', 42, 'BBpAmxU_NQo', 'Programming with Mosh', 'Analyze runtime scaling and build linear data structures from scratch.', ['Compare O(1), O(log n), O(n), and O(n^2)', 'Implement stacks and queues cleanly'], [['00:00', 0, 'Understanding Big-O tells you immediately how your algorithm scales from 100 to 10 million records.']], { isFreePreview: true }),
        ],
      },
      {
        id: 'dsa-sec-2',
        title: 'Module 2: Search, Sorting & Algorithmic Thinking',
        lessons: [
          makeLesson('dsa-2', 'Algorithms & Data Structures Foundations', '58:00', 58, '8hly31xKli0', 'freeCodeCamp / Treehouse', 'Master binary search, merge sort, recursion, and divide-and-conquer strategies.', ['Write iterative and recursive binary search'], [['00:00', 0, 'Binary search cuts the search space in half at every step, achieving O(log n) lookup.']]),
        ],
      },
      {
        id: 'dsa-sec-3',
        title: 'Module 3: Trees, Heaps, Graphs & Capstone Review',
        lessons: [
          makeLesson('dsa-3', 'Advanced Trees, Priority Queues & Union-Find', '65:00', 65, 'RBSGKlAvoiM', 'freeCodeCamp / William Fiset', 'Dive deep into binary heaps, AVL trees, hash collisions, and union-find.', ['Maintain balanced tree invariants'], [['00:00', 0, 'Priority queues power shortest-path algorithms and real-time job schedulers.']]),
          makeLesson('dsa-4', 'Graph Traversals (BFS/DFS) & Interview Patterns', '60:00', 60, 'CBYHwZcbD-s', 'Bro Code', 'Apply BFS, DFS, adjacency lists, and dynamic programming patterns.', ['Choose BFS vs DFS appropriately'], [['00:00', 0, 'Graphs model everything from prerequisite course dependencies to social networks.']], {
            quiz: [{
              id: 'q-dsa-4-1',
              prompt: 'What is the worst-case time complexity of Binary Search on a sorted array of n items?',
              options: ['O(n)', 'O(log n)', 'O(n^2)'],
              correctIndex: 1,
              explanation: 'Each comparison halves the remaining sorted search interval.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-dsa-1', authorName: 'Karan Mehta', authorRole: 'SWE Candidate (Demo)', rating: 5, createdAt: '2026-11-22', comment: 'Helped me organize Big-O and tree problems systematically.', helpfulCount: 28 }],
  },
  {
    id: 'course-dbms',
    slug: 'database-management-systems',
    title: 'Database Management Systems: SQL, PostgreSQL & NoSQL',
    subtitle:
      'Design normalized relational schemas, write complex SQL joins, optimize indexes, and build NoSQL stores with MongoDB.',
    description:
      'Comprehensive mastery of Database Management Systems: relational algebra, ACID transactions, SQL queries, PostgreSQL, indexing, and MongoDB document modeling.',
    category: 'Database Management',
    level: 'All Levels',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 449,
    originalPrice: 1799,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.8,
    reviewCount: 2290,
    studentsEnrolled: 21400,
    totalHours: 9.0,
    thumbnailUrl: '/images/courses/dbms.jpg',
    thumbnailAccent: '#0E7490',
    thumbnailSecondary: '#152238',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Design normalized relational schemas with primary keys, foreign keys, and constraints',
      'Write fluent SQL queries using JOIN, GROUP BY, CTEs, and window aggregations',
      'Compare relational PostgreSQL/MySQL systems with document-based MongoDB stores',
    ],
    requirements: ['No prior SQL or database experience needed'],
    instructor: {
      name: 'Devon Brooks',
      title: 'Staff Backend & Data Architect',
      bio: 'Devon designs high-reliability relational and distributed storage systems.',
      avatarInitials: 'DB',
      avatarColor: '#0E7490',
      avatarUrl: '/images/avatars/student-3.jpg',
      rating: 4.9,
      studentsCount: 61500,
      coursesCount: 5,
    },
    sections: [
      {
        id: 'db-sec-1',
        title: 'Module 1: Relational Models & Core SQL',
        lessons: [
          makeLesson('db-1', 'SQL & Relational Databases in 100 Seconds', '04:00', 4, 'zsjvFFKOm3c', 'Fireship', 'Get the crisp big picture of relational tables, foreign keys, and ACID guarantees.', ['Understand tables, keys, and ACID'], [['00:00', 0, 'Relational databases store structured entities across linked tables with strict integrity guarantees.']], { isFreePreview: true }),
          makeLesson('db-2', 'Learn SQL in 60 Minutes: SELECT, JOIN & Aggregates', '60:00', 60, 'p3qvj9hO_Bo', 'Web Dev Simplified', 'Practice filtering, multi-table INNER/LEFT joins, and grouping.', ['Write clean JOIN and GROUP BY queries'], [['00:00', 0, 'Joins combine normalized tables efficiently without duplicating master records.']]),
          makeLesson('db-3', 'Complete SQL & Database Design Bootcamp', '65:00', 65, 'HXV3zeQKqGY', 'freeCodeCamp / Mike Dane', 'Explore ER diagrams, constraints, triggers, and nested subqueries.', ['Translate ER diagrams into DDL schemas'], [['00:00', 0, 'Normalizing tables eliminates update anomalies and redundant storage.']]),
        ],
      },
      {
        id: 'db-sec-2',
        title: 'Module 2: MySQL & PostgreSQL Production Engineering',
        lessons: [
          makeLesson('db-4', 'MySQL Deep Dive: Indexing, Views & Stored Logic', '55:00', 55, '7S_tz1z_5bA', 'Programming with Mosh', 'Speed up read queries with B-tree indexes and craft reusable SQL views.', ['Design indexes without slowing down writes'], [['00:00', 0, 'Proper indexes turn full-table scans into millisecond lookups.']]),
          makeLesson('db-5', 'PostgreSQL Complete Course for Engineers', '60:00', 60, 'qw--VYLpxG4', 'freeCodeCamp.org', 'Master PostgreSQL types, constraints, transactions, and JSONB.', ['Run safe atomic transactions'], [['00:00', 0, 'PostgreSQL combines rock-solid SQL compliance with rich JSONB document capabilities.']]),
        ],
      },
      {
        id: 'db-sec-3',
        title: 'Module 3: NoSQL & Document Databases (MongoDB)',
        lessons: [
          makeLesson('db-6', 'MongoDB Crash Course & Schema Modeling', '35:00', 35, 'ofme2o29ngU', 'Web Dev Simplified', 'Learn when to embed vs. reference documents in MongoDB.', ['Model flexible JSON documents cleanly'], [['00:00', 0, 'Document databases shine when hierarchical data is queried together in one fetch.']]),
          makeLesson('db-7', 'MongoDB Aggregation & Indexing Workshop', '55:00', 55, 'c2M-rlkkT5o', 'Bro Code', 'Build aggregation pipelines and compound indexes in MongoDB.', ['Construct multi-stage aggregation pipelines'], [['00:00', 0, 'Choosing between SQL and NoSQL depends on your consistency and access patterns.']], {
            quiz: [{
              id: 'q-db-7-1',
              prompt: 'Which SQL clause filters groups after an aggregate function like COUNT() has been computed?',
              options: ['WHERE', 'HAVING', 'ORDER BY'],
              correctIndex: 1,
              explanation: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-db-1', authorName: 'Meera Krishnan', authorRole: 'Backend Intern (Demo)', rating: 5, createdAt: '2026-11-24', comment: 'Covering PostgreSQL and MongoDB side by side gave great perspective.', helpfulCount: 16 }],
  },
  {
    id: 'course-ai',
    slug: 'artificial-intelligence-foundations',
    title: 'Artificial Intelligence & Deep Neural Networks',
    subtitle:
      'Build true mathematical and visual intuition for neural networks, gradient descent, and backpropagation.',
    description:
      'Understand how modern AI systems learn from data across three focused visual modules: Neural Architectures, Optimization & Gradient Descent, and Backpropagation Calculus.',
    category: 'Artificial Intelligence',
    level: 'Intermediate',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 799,
    originalPrice: 2799,
    isTrending: true,
    isNew: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.95,
    reviewCount: 4120,
    studentsEnrolled: 38900,
    totalHours: 3.5,
    thumbnailUrl: '/images/courses/ai.jpg',
    thumbnailAccent: '#9333EA',
    thumbnailSecondary: '#1A0D35',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Visualize weights, biases, and layered activations inside deep neural networks',
      'Understand loss functions and how gradient descent navigates parameter space',
      'Trace the chain rule behind backpropagation cleanly',
    ],
    requirements: ['High school math comfort and basic programming familiarity'],
    instructor: {
      name: 'Dr. Aris Thorne',
      title: 'AI Researcher & Educator',
      bio: 'Dr. Thorne simplifies complex mathematical foundations of AI into intuitive, accessible explanations.',
      avatarInitials: 'AT',
      avatarColor: '#9333EA',
      avatarUrl: '/images/avatars/instructor-5.jpg',
      rating: 4.9,
      studentsCount: 74100,
      coursesCount: 6,
    },
    sections: [
      {
        id: 'ai-sec-1',
        title: 'Module 1: Neural Network Foundations',
        lessons: [
          makeLesson('ai-1', 'But What Is a Neural Network? (Visual Architecture)', '19:15', 19, 'aircAruvnKk', '3Blue1Brown', 'Explore neurons, weighted sums, activation functions, and layered feature detection.', ['Explain weights, biases, and activation layers'], [['00:00', 0, 'A neural network learns hierarchical abstractions by composing simple weighted linear combinations and nonlinear activations.']], { isFreePreview: true }),
        ],
      },
      {
        id: 'ai-sec-2',
        title: 'Module 2: Optimization & Loss Landscapes',
        lessons: [
          makeLesson('ai-2', 'Gradient Descent: How Neural Networks Learn', '21:00', 21, 'IHZwWFHWa-w', '3Blue1Brown', 'See how cost functions measure error and how negative gradients guide weight updates.', ['Interpret loss minimization and learning rates'], [['00:00', 0, 'Taking small steps proportional to the negative gradient steadily reduces prediction error.']]),
        ],
      },
      {
        id: 'ai-sec-3',
        title: 'Module 3: Backpropagation & Chain Rule Mechanics',
        lessons: [
          makeLesson('ai-3', 'Backpropagation Calculus & Chain Rule Intuition', '14:00', 14, 'tIeHLnjs5U8', '3Blue1Brown', 'Derive exactly how error gradients flow backward through layers.', ['Apply the multivariable chain rule cleanly'], [['00:00', 0, 'Backpropagation computes how sensitive the cost function is to every single weight efficiently in one backward pass.']], {
            quiz: [{
              id: 'q-ai-3-1',
              prompt: 'What is the purpose of Gradient Descent during neural network training?',
              options: [
                'To iteratively adjust weights in the direction that minimizes the cost function',
                'To delete training labels before inference',
                'To freeze all layer activations at zero',
              ],
              correctIndex: 0,
              explanation: 'Gradient descent steps opposite to the loss gradient to minimize prediction error.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-ai-1', authorName: 'Ishaan Verma', authorRole: 'ML Student (Demo)', rating: 5, createdAt: '2026-12-01', comment: 'Crystal clear intuition on backpropagation.', helpfulCount: 47 }],
  },
  {
    id: 'course-ml',
    slug: 'machine-learning-engineering',
    title: 'Machine Learning Engineering with Scikit-Learn',
    subtitle:
      'Build, train, validate, and evaluate supervised and unsupervised ML pipelines using Python and Scikit-Learn.',
    description:
      'Go hands-on with real datasets to master regression, classification, cross-validation, feature engineering, and production Scikit-Learn ML workflows.',
    category: 'Machine Learning',
    level: 'Intermediate',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 649,
    originalPrice: 2299,
    isBestseller: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.8,
    reviewCount: 2680,
    studentsEnrolled: 23500,
    totalHours: 6.0,
    thumbnailUrl: '/images/courses/ml.jpg',
    thumbnailAccent: '#1D4ED8',
    thumbnailSecondary: '#0D213B',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Split datasets cleanly to avoid train/test data leakage',
      'Train decision trees, logistic regression, and ensemble models in Scikit-Learn',
      'Evaluate precision, recall, F1-score, and confusion matrices responsibly',
    ],
    requirements: ['Basic Python familiarity'],
    instructor: {
      name: 'Dr. Aris Thorne',
      title: 'Lead Data Scientist & ML Educator',
      bio: 'Dr. Thorne teaches applied machine learning and reproducible model evaluation.',
      avatarInitials: 'AT',
      avatarColor: '#1D4ED8',
      avatarUrl: '/images/avatars/instructor-5.jpg',
      rating: 4.8,
      studentsCount: 74100,
      coursesCount: 6,
    },
    sections: [
      {
        id: 'ml-sec-1',
        title: 'Module 1: Supervised Learning Foundations',
        lessons: [
          makeLesson('ml-1', 'Python Machine Learning End-to-End Tutorial', '49:00', 49, '7eh4d6sabA0', 'Programming with Mosh', 'Walk through data loading, model fitting, decision trees, and accuracy evaluation.', ['Train and evaluate your first classifier'], [['00:00', 0, 'Clean data preparation determines 80% of real-world model reliability.']], { isFreePreview: true }),
        ],
      },
      {
        id: 'ml-sec-2',
        title: 'Module 2: Scikit-Learn Pipelines & Evaluation',
        lessons: [
          makeLesson('ml-2', 'Machine Learning Workflows with Scikit-Learn', '41:00', 41, '0Lt9w-BxKFQ', 'Simplilearn', 'Construct clean preprocessing + estimator pipelines and prevent data leakage.', ['Fit scalers strictly on training folds'], [['00:00', 0, 'Scikit-Learn unifies preprocessing and estimators behind fit() and predict().']]),
        ],
      },
      {
        id: 'ml-sec-3',
        title: 'Module 3: Feature Engineering & Applied Algorithms',
        lessons: [
          makeLesson('ml-3', 'Comprehensive Machine Learning Algorithms & Tuning', '65:00', 65, 'GwIo3gDZCVQ', 'Edureka', 'Compare regression, SVM, k-NN, clustering, and hyperparameter tuning.', ['Select metrics aligned with business & fairness goals'], [['00:00', 0, 'Accuracy alone misleads on imbalanced datasets—always inspect precision, recall, and fairness slices.']], {
            quiz: [{
              id: 'q-ml-3-1',
              prompt: 'Why should feature scaling be fitted only on the training split rather than the full dataset?',
              options: [
                'To prevent test-set statistics from leaking into model training',
                'Because Pandas cannot scale test columns',
                'To double the size of the training set',
              ],
              correctIndex: 0,
              explanation: 'Fitting scalers on the combined dataset leaks future test distribution parameters into training.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-ml-1', authorName: 'Nikhil Rao', authorRole: 'Data Analyst (Demo)', rating: 5, createdAt: '2026-11-29', comment: 'Loved the emphasis on avoiding data leakage.', helpfulCount: 21 }],
  },
  {
    id: 'course-cyber',
    slug: 'cyber-security-fundamentals',
    title: 'Cyber Security & Ethical Network Defense',
    subtitle:
      'Protect networks, web applications, and user credentials through practical ethical hacking and defensive security fundamentals.',
    description:
      'Learn defensive and offensive security concepts responsibly across network reconnaissance, OWASP web vulnerabilities, cryptography basics, and hardening practices.',
    category: 'Cyber Security',
    level: 'Beginner',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 549,
    originalPrice: 1999,
    isNew: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 1980,
    studentsEnrolled: 18400,
    totalHours: 7.0,
    thumbnailUrl: '/images/courses/cyber.jpg',
    thumbnailAccent: '#B91C1C',
    thumbnailSecondary: '#111827',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Understand threat modeling, CIA triad (Confidentiality, Integrity, Availability), and network defense',
      'Identify common OWASP Top 10 web risks like XSS, CSRF, and injection flaws',
      'Apply strong password hashing, TLS, and least-privilege access controls',
    ],
    requirements: ['Basic networking or web familiarity helpful but not required'],
    instructor: {
      name: 'Devon Brooks',
      title: 'Security & Infrastructure Engineer',
      bio: 'Devon leads application security reviews and teaches responsible defensive engineering.',
      avatarInitials: 'DB',
      avatarColor: '#B91C1C',
      avatarUrl: '/images/avatars/student-3.jpg',
      rating: 4.9,
      studentsCount: 61500,
      coursesCount: 5,
    },
    sections: [
      {
        id: 'sec-cyber-1',
        title: 'Module 1: Cyber Security & Networking Essentials',
        lessons: [
          makeLesson('cyber-1', 'Cyber Security Core Concepts & CIA Triad', '55:00', 55, 'U_P23SqJaDc', 'freeCodeCamp.org', 'Master confidentiality, integrity, availability, firewalls, and threat vectors.', ['Apply the CIA triad to software systems'], [['00:00', 0, 'Security begins with understanding what assets we protect and how attackers probe weak defaults.']], { isFreePreview: true }),
        ],
      },
      {
        id: 'sec-cyber-2',
        title: 'Module 2: Network Penetration Testing & Diagnostics',
        lessons: [
          makeLesson('cyber-2', 'Network Scanning, Enumeration & Defense', '60:00', 60, '3Kq1MIfTWCE', 'freeCodeCamp / The Cyber Mentor', 'Understand how ports, services, and network enumeration uncover misconfigurations.', ['Audit open services and firewall boundaries'], [['00:00', 0, 'Minimizing exposed ports and patching services stops most automated attacks immediately.']]),
          makeLesson('cyber-3', 'Ethical Hacking Lab Architecture & Enumeration', '60:00', 60, 'fNzpcB7ODxQ', 'TCM Security', 'Practice structured assessment methodology in isolated ethical lab environments.', ['Document findings clearly with remediation steps'], [['00:00', 0, 'Always work strictly inside authorized lab environments and document clear fixes.']]),
        ],
      },
      {
        id: 'sec-cyber-3',
        title: 'Module 3: Web Security & Incident Response',
        lessons: [
          makeLesson('cyber-4', 'Application Hardening & Defensive Security Practices', '45:00', 45, 'aFfeYlz90vw', 'Simplilearn', 'Defend credentials, monitor logs, and enforce zero-trust verification.', ['Apply least privilege and MFA everywhere'], [['00:00', 0, 'Defense in depth ensures no single compromised layer exposes sensitive user data.']], {
            quiz: [{
              id: 'q-cyber-4-1',
              prompt: 'What do the three letters of the CIA Triad stand for in information security?',
              options: [
                'Confidentiality, Integrity, Availability',
                'Cookies, Interfaces, Arrays',
                'Compiling, Indexing, Auditing',
              ],
              correctIndex: 0,
              explanation: 'Confidentiality, Integrity, and Availability form the core pillars of security.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-cyber-1', authorName: 'Zara Khan', authorRole: 'IT Analyst (Demo)', rating: 5, createdAt: '2026-12-02', comment: 'Great introduction to ethical defense and networking.', helpfulCount: 15 }],
  },
  {
    id: 'course-cloud',
    slug: 'cloud-computing-aws-docker',
    title: 'Cloud Computing, AWS & Container Architecture',
    subtitle:
      'Deploy scalable applications using cloud infrastructure, AWS core services, Docker containers, and Kubernetes orchestration.',
    description:
      'Bridge development and operations across three comprehensive modules: Cloud & AWS Foundations, Docker Containers, and Kubernetes Orchestration.',
    category: 'Cloud Computing',
    level: 'All Levels',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 749,
    originalPrice: 2499,
    isBestseller: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 3110,
    studentsEnrolled: 27800,
    totalHours: 10.5,
    thumbnailUrl: '/images/courses/cloud.jpg',
    thumbnailAccent: '#0369A1',
    thumbnailSecondary: '#122038',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Understand IaaS, PaaS, SaaS, IAM security, and AWS core services',
      'Package reproducible apps into lightweight Docker images and Compose stacks',
      'Orchestrate pods, services, and zero-downtime rollouts with Kubernetes',
    ],
    requirements: ['Basic command-line familiarity'],
    instructor: {
      name: 'Devon Brooks',
      title: 'Cloud & DevOps Principal',
      bio: 'Devon builds resilient containerized architectures on AWS and Kubernetes.',
      avatarInitials: 'DB',
      avatarColor: '#0369A1',
      avatarUrl: '/images/avatars/student-3.jpg',
      rating: 4.9,
      studentsCount: 61500,
      coursesCount: 5,
    },
    sections: [
      {
        id: 'cloud-sec-1',
        title: 'Module 1: Cloud Foundations & AWS Core Services',
        lessons: [
          makeLesson('cloud-1', 'Cloud Computing Fundamentals & Architecture', '48:00', 48, '2LaAJq1lB1Q', 'Edureka', 'Compare cloud deployment models, regions, availability zones, and elastic scaling.', ['Contrast IaaS, PaaS, and SaaS'], [['00:00', 0, 'Cloud infrastructure lets teams provision elastic compute and storage on demand.']], { isFreePreview: true }),
          makeLesson('cloud-2', 'AWS Basics: EC2, S3, VPC & IAM Security', '55:00', 55, 'ulprqHHWlng', 'freeCodeCamp / Digital Cloud', 'Configure virtual networks, object storage buckets, and least-privilege IAM roles.', ['Apply least-privilege IAM policies'], [['00:00', 0, 'Never use root credentials for daily deployments—create scoped IAM roles instead.']]),
          makeLesson('cloud-3', 'AWS Cloud Practitioner Architecture Deep Dive', '65:00', 65, 'SOTamWNgDKc', 'freeCodeCamp / Andrew Brown', 'Master billing alerts, serverless Lambda, RDS, and fault-tolerant design.', ['Design multi-AZ resilient workloads'], [['00:00', 0, 'Spreading workloads across availability zones protects against single-datacenter outages.']]),
        ],
      },
      {
        id: 'cloud-sec-2',
        title: 'Module 2: Docker Containers & Image Engineering',
        lessons: [
          makeLesson('cloud-4', 'Docker Tutorial: Images, Containers & Dockerfiles', '60:00', 60, '3c-iBn73dDE', 'TechWorld with Nana', 'Build optimized multi-stage Dockerfiles and run local multi-container stacks.', ['Write clean Dockerfiles and docker-compose.yml'], [['00:00', 0, 'Containers package code, runtime, and dependencies together so apps run identically everywhere.']]),
        ],
      },
      {
        id: 'cloud-sec-3',
        title: 'Module 3: Kubernetes Orchestration',
        lessons: [
          makeLesson('cloud-5', 'Kubernetes Architecture: Pods, Services & Deployments', '65:00', 65, 'X48VuDVv0do', 'TechWorld with Nana', 'Understand control planes, kubelet nodes, ConfigMaps, and declarative YAML manifests.', ['Expose applications reliably via Services'], [['00:00', 0, 'Kubernetes continuously reconciles desired YAML state with live cluster pods.']]),
          makeLesson('cloud-6', 'Docker & Kubernetes Production Workflows', '58:00', 58, 'kTp5xUtcalw', 'freeCodeCamp.org', 'Practice rolling updates, health probes, and container debugging.', ['Configure readiness and liveness probes'], [['00:00', 0, 'Readiness probes prevent traffic from hitting containers before startup completes.']], {
            quiz: [{
              id: 'q-cloud-6-1',
              prompt: 'Which Kubernetes resource ensures pods only receive user traffic once startup checks pass?',
              options: ['Readiness Probe', 'Dockerfile FROM', 'S3 Bucket Policy'],
              correctIndex: 0,
              explanation: 'A Readiness Probe signals when a container is ready to accept network traffic.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-cloud-1', authorName: 'Arjun Nair', authorRole: 'DevOps Engineer (Demo)', rating: 5, createdAt: '2026-12-04', comment: 'Connecting AWS basics straight into Docker and Kubernetes made deployment crystal clear.', helpfulCount: 33 }],
  },
  {
    id: 'course-ux-figma',
    slug: 'ui-ux-design-systems-figma',
    title: 'UI/UX Design Systems & Figma to Production',
    subtitle:
      'Craft cohesive user flows, accessible design tokens, auto-layout components, and developer-ready Figma prototypes.',
    description:
      'Bridge user research and engineering handoff across UX fundamentals, Figma wireframing, Auto Layout, design tokens, and accessible hierarchy.',
    category: 'UI/UX Design',
    level: 'Beginner',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'November 2026',
    price: 0,
    originalPrice: 1299,
    isFree: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.8,
    reviewCount: 1840,
    studentsEnrolled: 22150,
    totalHours: 4.2,
    thumbnailUrl: '/images/courses/ux-figma.jpg',
    thumbnailAccent: '#D97706',
    thumbnailSecondary: '#2D143B',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Separate UX architecture and user flows from high-craft UI visual polish',
      'Build scalable design systems using Figma styles, variables, and Auto Layout',
      'Design high-contrast typography and clear keyboard focus states',
    ],
    requirements: ['A free Figma account'],
    instructor: {
      name: 'Nadia Al-Khatib',
      title: 'Principal Product Designer',
      bio: 'Nadia builds multi-brand accessible design systems for SaaS and edtech products.',
      avatarInitials: 'NA',
      avatarColor: '#D97706',
      avatarUrl: '/images/avatars/student-2.jpg',
      rating: 4.85,
      studentsCount: 39400,
      coursesCount: 4,
    },
    sections: [
      {
        id: 'ux-sec-1',
        title: 'Module 1: UX Principles & Figma Foundations',
        lessons: [
          makeLesson('ux-1', 'UI vs. UX Design: Real-World Decision Making', '06:15', 6, 'TgqeRTwZvIo', 'DesignCourse', 'See how UX structure and UI visual craft work together.', ['Distinguish UX flows from UI polish'], [['00:00', 0, 'Great UI cannot rescue confusing UX; first solve the user flow, then elevate clarity.']], { isFreePreview: true }),
          makeLesson('ux-2', 'Rapid Wireframing & Interface Basics in Figma', '24:00', 24, 'FTFaQWZBqQ8', 'AJ&Smart', 'Jump into Figma frames, grids, and rapid low-fidelity wireframes.', ['Iterate rapid flows with 8px spacing multiples'], [['00:00', 0, 'Consistent 8px spacing multiples keep cards, buttons, and typography balanced automatically.']]),
        ],
      },
      {
        id: 'ux-sec-2',
        title: 'Module 2: Typography, Color Tokens & Prototyping',
        lessons: [
          makeLesson('ux-3', 'Typography Scales, Color Styles & Design Basics', '18:30', 19, 'jk1T0CdLxwU', 'Jesse Showalter', 'Establish clean typographic contrast and semantic color tokens.', ['Name colors by semantic role for dark/light themes'], [['00:00', 0, 'Naming colors by role—like surface-primary or text-muted—prepares your system for Dark and Light themes.']]),
          makeLesson('ux-4', 'Wireframe to High-Fidelity Mockup & Prototype', '36:00', 36, 'c9Wg6Cb_YlU', 'freeCodeCamp / Adrian Twarog', 'Transform rough wireframes into interactive multi-screen prototypes.', ['Test flows with realistic content lengths'], [['00:00', 0, 'Testing designs with realistic long titles reveals wrapping issues before engineering begins.']]),
        ],
      },
      {
        id: 'ux-sec-3',
        title: 'Module 3: Design Systems, Auto Layout & Handoff',
        lessons: [
          makeLesson('ux-5', 'Auto Layout, Reusable Components & Variants', '45:00', 45, 'jwCmIBJ8Jtc', 'freeCodeCamp / Joseph Brendan', 'Master Figma Auto Layout and keyboard focus button variants.', ['Include focus-visible states in every button variant'], [['00:00', 0, 'Auto Layout maps directly to CSS Flexbox gap, padding, and alignment.']]),
          makeLesson('ux-6', 'Visual Hierarchy, Contrast & Developer Handoff', '22:10', 22, '_Hp_dI0DzY4', 'DesignCourse', 'Audit whitespace, contrast, and accessible handoff specs.', ['Ensure 44x44px interactive touch targets'], [['00:00', 0, 'Annotated focus orders and button labels save hours during engineering handoff.']], {
            quiz: [{
              id: 'q-ux-6-1',
              prompt: 'Why should Figma design systems document explicit focus-visible states on components?',
              options: ['So keyboard-only learners clearly see which button or input is focused', 'To increase PNG file size', 'To replace semantic HTML'],
              correctIndex: 0,
              explanation: 'Designing high-visibility focus states upfront ensures keyboard accessibility ships to production.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-ux-1', authorName: 'Tessa Morales', authorRole: 'UX Designer (Demo)', rating: 5, createdAt: '2026-10-22', comment: 'Auto Layout to CSS Flexbox made handoff seamless.', helpfulCount: 24 }],
  },
  {
    id: 'course-node-api',
    slug: 'nodejs-express-rest-api-engineering',
    title: 'Node.js, Express & REST API Engineering',
    subtitle:
      'Design scalable RESTful APIs, middleware pipelines, validation, and secure JWT authentication with Node.js.',
    description:
      'Build production backend services with Node.js and Express across runtime internals, Express middleware, REST standards, and JWT authentication.',
    category: 'Web Development',
    level: 'Intermediate',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'November 2026',
    price: 549,
    originalPrice: 1899,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 2890,
    studentsEnrolled: 26340,
    totalHours: 5.5,
    thumbnailUrl: '/images/courses/node-api.jpg',
    thumbnailAccent: '#15803D',
    thumbnailSecondary: '#142420',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Understand the Node.js non-blocking event loop and module system',
      'Architect modular Express routers, validation middleware, and structured JSON errors',
      'Implement secure JWT authentication and role-based access middleware',
    ],
    requirements: ['Solid JavaScript fundamentals'],
    instructor: {
      name: 'Devon Brooks',
      title: 'Staff Backend Engineer',
      bio: 'Devon builds high-throughput Node.js microservices and developer APIs.',
      avatarInitials: 'DB',
      avatarColor: '#15803D',
      avatarUrl: '/images/avatars/student-3.jpg',
      rating: 4.9,
      studentsCount: 61500,
      coursesCount: 5,
    },
    sections: [
      {
        id: 'node-sec-1',
        title: 'Module 1: Node.js Runtime & Core Modules',
        lessons: [
          makeLesson('node-1', 'Node.js Runtime, V8 & Non-Blocking Event Loop', '32:00', 32, 'TlB_eWDSMt4', 'Programming with Mosh', 'Explore asynchronous I/O on Node’s single-threaded event loop.', ['Keep CPU work off the main event loop'], [['00:00', 0, 'Node.js executes asynchronous I/O cleanly via V8 and libuv.']], { isFreePreview: true }),
          makeLesson('node-2', 'Core Node Modules: Path, FS, Events & HTTP Servers', '40:20', 40, 'fBNz5xF-Kx4', 'Traversy Media', 'Work with path, fs/promises, events, and raw node:http servers.', ['Resolve cross-platform paths safely'], [['00:00', 0, 'Understanding built-in http and fs modules demystifies everything Express does.']]),
        ],
      },
      {
        id: 'node-sec-2',
        title: 'Module 2: Express Routing & REST Architecture',
        lessons: [
          makeLesson('node-3', 'Modern Node.js Patterns & Async Workflows', '12:30', 13, 'ENrzD9HAZK4', 'Fireship', 'Write concise async/await pipelines and safeguard environment configs.', ['Use try/catch boundaries cleanly'], [['00:00', 0, 'Modern Node.js ships native fetch, test runners, and clean ES module support.']]),
          makeLesson('node-4', 'Express.js Routing, Middleware & Error Handling', '35:00', 35, 'SccSCuHhOw0', 'Web Dev Simplified', 'Compose modular express.Router() pipelines and centralized error handlers.', ['Centralize 404 and 500 JSON error middleware'], [['00:00', 0, 'Centralized error middleware keeps try/catch boilerplate out of route handlers.']]),
        ],
      },
      {
        id: 'node-sec-3',
        title: 'Module 3: REST Standards & JWT Security',
        lessons: [
          makeLesson('node-5', 'Designing Clean RESTful Endpoints & HTTP Status Codes', '29:15', 29, 'pKd0Rpw7O48', 'Programming with Mosh', 'Build predictable CRUD resources with accurate HTTP status codes.', ['Distinguish 200, 201, 400, 401, 403, and 404'], [['00:00', 0, 'Structured 400 validation payloads allow accessible forms to announce exact field errors.']]),
          makeLesson('node-6', 'JWT Authentication & Role-Based Route Guards', '37:40', 38, 'kXtXImOqCYQ', 'Dave Gray', 'Protect API routes with signed JWTs and role middleware.', ['Return 401 vs 403 accurately'], [['00:00', 0, 'Returning 401 when unauthenticated and 403 when lacking role permissions keeps authorization crystal clear.']], {
            quiz: [{
              id: 'q-node-6-1',
              prompt: 'Which HTTP status code properly indicates missing or invalid authentication credentials?',
              options: ['201 Created', '401 Unauthorized', '503 Service Unavailable'],
              correctIndex: 1,
              explanation: '401 Unauthorized signals missing/invalid auth; 403 signals forbidden role access.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-node-1', authorName: 'Kevin Wu', authorRole: 'Full-Stack Dev (Demo)', rating: 5, createdAt: '2026-11-08', comment: 'Zero-fluff path from Node modules through JWT security.', helpfulCount: 27 }],
  },
  {
    id: 'course-marketing',
    slug: 'digital-marketing-seo-analytics',
    title: 'Digital Marketing, SEO & Growth Analytics',
    subtitle:
      'Drive ethical organic search growth, content strategy, and measurable digital campaigns from scratch.',
    description:
      'Learn modern digital marketing foundations, search engine optimization (SEO), keyword research, and conversion measurement across three practical modules.',
    category: 'Digital Marketing',
    level: 'Beginner',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 0,
    originalPrice: 999,
    isFree: true,
    isNew: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.7,
    reviewCount: 1420,
    studentsEnrolled: 15800,
    totalHours: 3.8,
    thumbnailUrl: '/images/courses/marketing.jpg',
    thumbnailAccent: '#C026D3',
    thumbnailSecondary: '#2B123F',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Build cohesive digital marketing funnels across search, social, and email',
      'Perform keyword intent research and on-page SEO optimization',
      'Align inclusive web accessibility (headings, alt text, fast pages) with higher search rankings',
    ],
    requirements: ['No marketing background required'],
    instructor: {
      name: 'Nadia Al-Khatib',
      title: 'Growth Strategist & Product Educator',
      bio: 'Nadia helps digital educators and ethical startups grow organic reach without dark patterns.',
      avatarInitials: 'NA',
      avatarColor: '#C026D3',
      avatarUrl: '/images/avatars/student-2.jpg',
      rating: 4.8,
      studentsCount: 39400,
      coursesCount: 4,
    },
    sections: [
      {
        id: 'mkt-sec-1',
        title: 'Module 1: Digital Marketing Foundations',
        lessons: [
          makeLesson('mkt-1', 'Digital Marketing Overview & Funnel Strategy', '08:00', 8, 'bixR-KIJKYM', 'Simplilearn', 'Understand organic vs. paid channels and full-funnel learner journeys.', ['Map awareness, consideration, and conversion funnels'], [['00:00', 0, 'Ethical digital marketing matches helpful educational content directly to real user questions.']], { isFreePreview: true }),
        ],
      },
      {
        id: 'mkt-sec-2',
        title: 'Module 2: Content, Social & Channel Execution',
        lessons: [
          makeLesson('mkt-2', 'Digital Marketing Channels & Campaign Execution', '45:00', 45, 'nU-IIXBWlS4', 'Simplilearn', 'Plan multi-channel content calendars, email onboarding, and campaign analytics.', ['Track retention and engagement ethically'], [['00:00', 0, 'Accessible emails and alt-tagged visuals ensure every subscriber can read your campaigns.']]),
        ],
      },
      {
        id: 'mkt-sec-3',
        title: 'Module 3: Search Engine Optimization (SEO)',
        lessons: [
          makeLesson('mkt-3', 'Complete SEO Course: Keyword Research & Ranking', '52:00', 52, 'xsVTqzratPs', 'Ahrefs / Sam Oh', 'Master search intent, technical site structure, semantic headings, and backlinks.', ['Audit semantic headings and image alt text for SEO'], [['00:00', 0, 'Good accessibility and good SEO share the same foundation: clear headings, descriptive links, and fast semantic HTML.']], {
            quiz: [{
              id: 'q-mkt-3-1',
              prompt: 'How does semantic HTML accessibility directly benefit Search Engine Optimization (SEO)?',
              options: [
                'Clear headings, alt text, and fast structure help both screen readers and search crawlers understand content',
                'It hides page titles from Google',
                'It disables mobile responsiveness',
              ],
              correctIndex: 0,
              explanation: 'Search engines rely on semantic headings and descriptive alt text just like assistive technologies.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-mkt-1', authorName: 'Tara Singh', authorRole: 'Content Lead (Demo)', rating: 5, createdAt: '2026-12-03', comment: 'Loved connecting accessibility best practices with technical SEO.', helpfulCount: 14 }],
  },
  {
    id: 'course-communication',
    slug: 'executive-communication-skills',
    title: 'Confident Communication & Presentation Skills',
    subtitle:
      'Speak clearly, structure persuasive presentations, listen actively, and lead inclusive team discussions.',
    description:
      'Develop practical communication confidence for technical demos, job interviews, public talks, and inclusive team collaboration across three actionable modules.',
    category: 'Communication Skills',
    level: 'All Levels',
    language: 'English (Captions & Transcripts)',
    lastUpdated: 'December 2026',
    price: 0,
    originalPrice: 899,
    isFree: true,
    isAccessibilityCertified: true,
    isPublished: true,
    rating: 4.9,
    reviewCount: 1650,
    studentsEnrolled: 19200,
    totalHours: 2.5,
    thumbnailUrl: '/images/courses/communication.jpg',
    thumbnailAccent: '#4F46E5',
    thumbnailSecondary: '#1D1438',
    accessibilityFeatures: ['Closed Captions', 'Full Transcript', 'Keyboard Friendly', 'Audio Summary'],
    whatYouWillLearn: [
      'Replace nervous pacing with clear vocal projection and purposeful pauses',
      'Structure spontaneous answers smoothly using What / So What / Now What',
      'Deliver inclusive presentations with legible slides and clear verbal descriptions',
    ],
    requirements: ['No prerequisites — ideal for students, engineers, and leaders'],
    instructor: {
      name: 'Dr. Elena Vance',
      title: 'Educator & Inclusive Communication Coach',
      bio: 'Dr. Vance coaches technical teams on clear, empathetic, accessible communication.',
      avatarInitials: 'EV',
      avatarColor: '#4F46E5',
      avatarUrl: '/images/avatars/instructor-2.jpg',
      rating: 4.95,
      studentsCount: 92300,
      coursesCount: 5,
    },
    sections: [
      {
        id: 'comm-sec-1',
        title: 'Module 1: Confidence & Presence',
        lessons: [
          makeLesson('comm-1', 'Overcoming Speaking Anxiety & Building Confidence', '07:00', 7, 'tShavGuo0_E', 'WellCast', 'Apply practical breathing, preparation, and framing habits before presenting.', ['Calm nerves using structured openings'], [['00:00', 0, 'Confidence comes from clear structure and genuine focus on helping your audience.']], { isFreePreview: true }),
        ],
      },
      {
        id: 'comm-sec-2',
        title: 'Module 2: Vocal Clarity & Active Listening',
        lessons: [
          makeLesson('comm-2', 'How to Speak So People Want to Listen', '10:00', 10, 'eIho2S0ZahI', 'Julian Treasure (TED)', 'Improve vocal pace, clarity, warmth, and honest communication habits.', ['Avoid jargon overload and speak at an inclusive pace'], [['00:00', 0, 'Speaking with clear pacing helps non-native listeners, captioners, and every audience member follow along.']]),
        ],
      },
      {
        id: 'comm-sec-3',
        title: 'Module 3: Impromptu & Executive Storytelling',
        lessons: [
          makeLesson('comm-3', 'Think Fast, Talk Smart: Structured Spontaneous Speaking', '58:00', 58, 'HAnw168huqA', 'Matt Abrahams (Stanford GSB)', 'Master Problem-Solution-Benefit and What-So What-Now What communication frameworks.', ['Structure answers crisply under pressure'], [['00:00', 0, 'Using a simple 3-part framework frees mental bandwidth so you can listen deeply while staying concise.']], {
            quiz: [{
              id: 'q-comm-3-1',
              prompt: 'Which simple 3-part framework helps structure spontaneous updates clearly?',
              options: ['What, So What, Now What', 'Random, Fast, Loud', 'Read Slides Verbatim'],
              correctIndex: 0,
              explanation: 'What -> So What -> Now What quickly states the point, why it matters, and the next action.',
            }],
          }),
        ],
      },
    ],
    reviews: [{ id: 'rev-comm-1', authorName: 'Devika Joshi', authorRole: 'Product Manager (Demo)', rating: 5, createdAt: '2026-12-05', comment: 'Immediately improved how I structure project demos.', helpfulCount: 19 }],
  },
];

export function getCourseBySlug(slug: string, list: Course[] = COURSES): Course | undefined {
  return list.find((c) => c.slug === slug || c.id === slug);
}

export function getCourseById(id: string, list: Course[] = COURSES): Course | undefined {
  return list.find((c) => c.id === id);
}

export function getAllLessonsForCourse(course: Course): Lesson[] {
  return course.sections.flatMap((section) => section.lessons);
}

export function getLessonById(course: Course, lessonId: string): Lesson | undefined {
  return getAllLessonsForCourse(course).find((l) => l.id === lessonId);
}
