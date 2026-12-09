import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, GitCompare, LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { CourseCard } from '../components/common/CourseCard';
import { useApp } from '../context/AppContext';
import { AccessibilityFeatureTag, CourseLevel } from '../types/lms';

const ALL_LEVELS: CourseLevel[] = ['Beginner', 'Intermediate', 'All Levels'];

const A11Y_TAGS: AccessibilityFeatureTag[] = [
  'Closed Captions',
  'Full Transcript',
  'Keyboard Friendly',
  'Screen Reader Verified',
  'Audio Summary',
];

export const CoursesPage: React.FC = () => {
  const { courses, categories } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedA11y, setSelectedA11y] = useState<AccessibilityFeatureTag[]>([]);
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'rating' | 'shortest' | 'price-asc'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'horizontal'>('grid');

  const toggleA11yTag = (tag: AccessibilityFeatureTag) => {
    setSelectedA11y((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setPriceFilter('all');
    setMinRating(0);
    setSelectedA11y([]);
    setSortBy('popular');
    setSearchParams({});
  };

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = courses.filter((course) => {
      if (selectedCategory !== 'All' && course.category !== selectedCategory) return false;
      if (selectedLevel !== 'All' && course.level !== selectedLevel) return false;
      if (priceFilter === 'free' && !course.isFree && course.price > 0) return false;
      if (priceFilter === 'paid' && (course.isFree || course.price === 0)) return false;
      if (minRating > 0 && course.rating < minRating) return false;
      if (
        selectedA11y.length > 0 &&
        !selectedA11y.every((tag) => course.accessibilityFeatures.includes(tag))
      ) {
        return false;
      }
      if (q) {
        const hay = [
          course.title,
          course.subtitle,
          course.category,
          course.instructor.name,
          ...course.sections.flatMap((s) => s.lessons.map((l) => l.title)),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      if (sortBy === 'shortest') return a.totalHours - b.totalHours;
      if (sortBy === 'price-asc') return a.price - b.price;
      return b.studentsEnrolled - a.studentsEnrolled;
    });
  }, [courses, minRating, priceFilter, query, selectedA11y, selectedCategory, selectedLevel, sortBy]);

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.25rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '1.75rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
            Explore LearnAble Catalogue
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Browse {courses.length} accessible courses with unique thumbnails, individual YouTube video lessons, and certificates.
          </p>
        </div>
        <Link to="/compare" className="btn btn-outline-brand btn-sm">
          <GitCompare size={16} aria-hidden="true" />
          Compare Courses Side-by-Side
        </Link>
      </div>

      {/* Top Search & Sort Bar */}
      <div
        className="card-box"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.75rem',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 280px' }}>
          <Search
            size={17}
            style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses, instructors, or lesson topics..."
            aria-label="Filter catalog by keyword"
            className="field-input"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem', fontWeight: 700 }}>
            <span>Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort courses"
              className="field-select"
              style={{ width: 'auto' }}
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest Courses</option>
              <option value="rating">Highest Rated</option>
              <option value="shortest">Shortest Duration</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </label>

          <div style={{ display: 'inline-flex', border: '1px solid var(--border-subtle)', borderRadius: '6px', overflow: 'hidden' }}>
            <button
              type="button"
              className={`icon-btn ${viewMode === 'grid' ? 'btn-primary' : ''}`}
              style={{ borderRadius: 0 }}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={17} />
            </button>
            <button
              type="button"
              className={`icon-btn ${viewMode === 'horizontal' ? 'btn-primary' : ''}`}
              style={{ borderRadius: 0 }}
              aria-label="List view"
              aria-pressed={viewMode === 'horizontal'}
              onClick={() => setViewMode('horizontal')}
            >
              <List size={17} />
            </button>
          </div>
        </div>
      </div>

      <div className="catalog-layout">
        {/* Left Filter Sidebar */}
        <aside className="card-box" aria-label="Course filters">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Filter size={17} aria-hidden="true" />
              Filters
            </h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
              <RotateCcw size={14} aria-hidden="true" />
              Reset
            </button>
          </div>

          <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.25rem' }}>
            <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Category</legend>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {['All', ...categories].map((cat) => (
                <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.25rem' }}>
            <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Price</legend>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {[
                { id: 'all', label: 'All Courses' },
                { id: 'free', label: 'Free Courses Only' },
                { id: 'paid', label: 'Paid Courses' },
              ].map((opt) => (
                <label key={opt.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="price"
                    checked={priceFilter === opt.id}
                    onChange={() => setPriceFilter(opt.id as typeof priceFilter)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.25rem' }}>
            <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Difficulty</legend>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {['All', ...ALL_LEVELS].map((lvl) => (
                <label key={lvl} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="level"
                    checked={selectedLevel === lvl}
                    onChange={() => setSelectedLevel(lvl)}
                  />
                  <span>{lvl}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.25rem' }}>
            <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Rating</legend>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {[
                { val: 0, label: 'Any rating' },
                { val: 4.5, label: '4.5 stars & up' },
                { val: 4.8, label: '4.8 stars & up' },
              ].map((opt) => (
                <label key={opt.val} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === opt.val}
                    onChange={() => setMinRating(opt.val)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
            <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              Accessibility Features
            </legend>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {A11Y_TAGS.map((tag) => (
                <label key={tag} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={selectedA11y.includes(tag)}
                    onChange={() => toggleA11yTag(tag)}
                  />
                  <span>{tag}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </aside>

        {/* Results Panel */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }} role="status">
              Showing {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="card-box" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <h2 style={{ margin: '0 0 0.5rem' }}>No matching courses found</h2>
              <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)' }}>
                Try clearing one of your active filters or searching a broader topic.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="courses-grid">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} layout="grid" />
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} layout="horizontal" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
