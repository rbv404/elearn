import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, GitCompare } from 'lucide-react';
import { StarRating } from '../components/common/StarRating';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse } from '../data/courses';

export const CompareCoursesPage: React.FC = () => {
  const { courses } = useApp();
  const [selectedIds, setSelectedIds] = useState<string[]>([
    courses[0]?.id || '',
    courses[1]?.id || '',
    courses[2]?.id || '',
  ]);

  const updateSlot = (slotIndex: number, courseId: string) => {
    setSelectedIds((prev) => prev.map((id, idx) => (idx === slotIndex ? courseId : id)));
  };

  const selectedCourses = selectedIds
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-brand" style={{ marginBottom: '0.6rem' }}>
          <GitCompare size={13} aria-hidden="true" />
          Side-by-Side Comparison
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Compare LearnAble Courses
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Evaluate courses side-by-side by price, rating, duration, instructor, difficulty, lesson count, and accessibility features.
        </p>
      </div>

      {/* Selectors */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        {[0, 1, 2].map((slot) => (
          <label key={slot} className="card-box" style={{ display: 'grid', gap: '0.45rem', fontSize: '0.88rem', fontWeight: 700 }}>
            Course {slot + 1}
            <select
              value={selectedIds[slot] || ''}
              onChange={(e) => updateSlot(slot, e.target.value)}
              className="field-select"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {/* Comparison Matrix */}
      <div className="card-box" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-subtle)', textAlign: 'left' }}>
              <th style={{ padding: '0.9rem', minWidth: 150 }}>Attribute</th>
              {selectedCourses.map((c, idx) => (
                <th key={`${c?.id}-${idx}`} style={{ padding: '0.9rem', minWidth: 230 }}>
                  {c && (
                    <Link to={`/course/${c.slug}`} style={{ color: 'var(--brand-vibrant)' }}>
                      {c.title}
                    </Link>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '0.85rem', fontWeight: 700 }}>Price</td>
              {selectedCourses.map((c, idx) => (
                <td key={`p-${idx}`} style={{ padding: '0.85rem', fontWeight: 800 }}>
                  {c && (c.isFree || c.price === 0 ? 'Free' : `₹${c.price}`)}
                </td>
              ))}
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '0.85rem', fontWeight: 700 }}>Rating</td>
              {selectedCourses.map((c, idx) => (
                <td key={`r-${idx}`} style={{ padding: '0.85rem' }}>
                  {c && <StarRating rating={c.rating} reviewCount={c.reviewCount} />}
                </td>
              ))}
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '0.85rem', fontWeight: 700 }}>Duration</td>
              {selectedCourses.map((c, idx) => (
                <td key={`d-${idx}`} style={{ padding: '0.85rem' }}>{c?.totalHours} total hours</td>
              ))}
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '0.85rem', fontWeight: 700 }}>Instructor</td>
              {selectedCourses.map((c, idx) => (
                <td key={`i-${idx}`} style={{ padding: '0.85rem' }}>{c?.instructor.name}</td>
              ))}
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '0.85rem', fontWeight: 700 }}>Difficulty</td>
              {selectedCourses.map((c, idx) => (
                <td key={`l-${idx}`} style={{ padding: '0.85rem' }}>{c?.level}</td>
              ))}
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '0.85rem', fontWeight: 700 }}>Modules &amp; Lessons</td>
              {selectedCourses.map((c, idx) => (
                <td key={`n-${idx}`} style={{ padding: '0.85rem' }}>
                  {c ? `${c.sections.length} modules • ${getAllLessonsForCourse(c).length} lessons` : ''}
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ padding: '0.85rem', fontWeight: 700 }}>Accessibility</td>
              {selectedCourses.map((c, idx) => (
                <td key={`a-${idx}`} style={{ padding: '0.85rem' }}>
                  <div style={{ display: 'grid', gap: '0.25rem' }}>
                    {c?.accessibilityFeatures.map((f) => (
                      <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem' }}>
                        <Check size={13} color="var(--text-success)" aria-hidden="true" /> {f}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
