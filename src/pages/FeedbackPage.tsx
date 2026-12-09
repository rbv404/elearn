import React, { useState } from 'react';
import { Accessibility, CheckCircle2, MessageSquareHeart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FeedbackCategory } from '../types/lms';

const FEEDBACK_CATEGORIES: Array<{ id: FeedbackCategory; label: string }> = [
  { id: 'course-review', label: 'Course Review & Star Rating' },
  { id: 'instructor-review', label: 'Instructor Feedback' },
  { id: 'accessibility-issue', label: 'Report Accessibility Problem' },
  { id: 'technical-issue', label: 'Report Technical Issue' },
  { id: 'suggestion', label: 'Feature Suggestion' },
  { id: 'platform-feedback', label: 'General Platform Feedback' },
];

export const FeedbackPage: React.FC = () => {
  const { courses, feedbackReports, submitFeedback } = useApp();

  const [category, setCategory] = useState<FeedbackCategory>('accessibility-issue');
  const [courseId, setCourseId] = useState(courses[0]?.id || '');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submittedFlag, setSubmittedFlag] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    submitFeedback({
      category,
      title,
      description,
      courseId: category === 'course-review' || category === 'accessibility-issue' ? courseId : undefined,
      rating: category === 'course-review' || category === 'instructor-review' || category === 'platform-feedback' ? rating : undefined,
    });
    setTitle('');
    setDescription('');
    setSubmittedFlag(true);
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-a11y" style={{ marginBottom: '0.6rem' }}>
          <MessageSquareHeart size={13} aria-hidden="true" />
          Feedback &amp; Accessibility Reporting
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Student Feedback, Reviews &amp; Accessibility Reports
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Rate courses, share suggestions, or report accessibility barriers directly to the LearnAble review queue.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Submission Form */}
        <section className="card-box" aria-labelledby="feedback-form-heading">
          <h2 id="feedback-form-heading" style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>
            Submit Feedback or Report an Issue
          </h2>

          {submittedFlag && (
            <div
              role="status"
              style={{
                background: 'var(--bg-success-soft)',
                color: 'var(--text-success)',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <CheckCircle2 size={18} aria-hidden="true" />
              Thank you! Your feedback has been saved and routed to the review queue.
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.95rem' }}>
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.88rem', fontWeight: 700 }}>
              Feedback Type
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                className="field-select"
              >
                {FEEDBACK_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </label>

            {(category === 'course-review' || category === 'accessibility-issue') && (
              <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.88rem', fontWeight: 700 }}>
                Related Course
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="field-select"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </label>
            )}

            {(category === 'course-review' || category === 'instructor-review' || category === 'platform-feedback') && (
              <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
                <legend style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                  Star Rating ({rating}/5)
                </legend>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`btn btn-sm ${rating >= star ? 'btn-primary' : 'btn-secondary'}`}
                      aria-label={`Rate ${star} stars`}
                      onClick={() => setRating(star)}
                    >
                      <Star size={14} fill={rating >= star ? '#ffffff' : 'none'} />
                      {star}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.88rem', fontWeight: 700 }}>
              Subject / Summary
              <input
                type="text"
                className="field-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Missing keyboard shortcut hint or Great React course!"
                required
              />
            </label>

            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.88rem', fontWeight: 700 }}>
              Detailed Feedback
              <textarea
                rows={4}
                className="field-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your review, suggestion, or accessibility/technical details..."
                required
              />
            </label>

            <button type="submit" className="btn btn-primary btn-lg">
              Submit Feedback
            </button>
          </form>
        </section>

        {/* Recent Feedback Log */}
        <section className="card-box" aria-labelledby="feedback-history-heading">
          <h2 id="feedback-history-heading" style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>
            Submitted Feedback &amp; Accessibility Queue ({feedbackReports.length})
          </h2>

          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {feedbackReports.map((fb) => (
              <article
                key={fb.id}
                style={{
                  padding: '0.9rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <span className={`badge ${fb.category === 'accessibility-issue' ? 'badge-bestseller' : 'badge-brand'}`}>
                    {fb.category === 'accessibility-issue' && <Accessibility size={12} aria-hidden="true" />}
                    {fb.category}
                  </span>
                  <span className={`badge ${fb.status === 'resolved' ? 'badge-a11y' : 'badge-neutral'}`} style={{ textTransform: 'capitalize' }}>
                    {fb.status}
                  </span>
                </div>
                <h3 style={{ margin: '0 0 0.25rem', fontSize: '0.98rem' }}>{fb.title}</h3>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {fb.description}
                </p>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  By {fb.authorName} • {new Date(fb.createdAt).toLocaleDateString()}
                  {fb.rating ? ` • Rated ${fb.rating}/5 ★` : ''}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
