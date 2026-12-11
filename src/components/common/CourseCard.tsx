import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  Award,
  Check,
  Clock,
  Heart,
  PlayCircle,
  ShoppingCart,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useApp } from '../../context/AppContext';
import { getAllLessonsForCourse } from '../../data/courses';
import { Course } from '../../types/lms';
import { StarRating } from './StarRating';

interface CourseCardProps {
  course: Course;
  layout?: 'grid' | 'horizontal';
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, layout = 'grid' }) => {
  const navigate = useNavigate();
  const { settings } = useAccessibility();
  const {
    isEnrolled,
    isInWishlist,
    isInCart,
    getCourseProgressPercent,
    getCertificateForCourse,
    enrollCourse,
    toggleWishlist,
    addToCart,
  } = useApp();

  const [imgSrc, setImgSrc] = useState(course.thumbnailUrl || '/images/fallback-course.jpg');

  const enrolled = isEnrolled(course.id);
  const wishlisted = isInWishlist(course.id);
  const inCart = isInCart(course.id);
  const progress = getCourseProgressPercent(course.id);
  const certificate = getCertificateForCourse(course.id);
  const lessonCount = getAllLessonsForCourse(course).length;

  const discountPct =
    !course.isFree && course.price > 0 && course.originalPrice > course.price
      ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
      : 0;

  const handlePrimaryAction = () => {
    if (enrolled) {
      navigate(`/learn/${course.slug}`);
      return;
    }
    if (course.isFree || course.price === 0) {
      enrollCourse(course.id);
      navigate(`/learn/${course.slug}`);
      return;
    }
    if (inCart) {
      navigate('/cart');
      return;
    }
    addToCart(course.id);
  };

  return (
    <article
      className="course-card"
      style={
        layout === 'horizontal'
          ? { flexDirection: 'row', alignItems: 'stretch', flexWrap: 'wrap' }
          : undefined
      }
    >
      {!settings.lowBandwidthMode && (
        <div
          className="course-thumb-wrap"
          style={
            layout === 'horizontal'
              ? { minWidth: '250px', flex: '0 0 280px', borderBottom: 'none', borderRight: '1px solid var(--border-subtle)' }
              : undefined
          }
        >
          <img
            src={imgSrc}
            alt={`${course.title} — ${course.category} course thumbnail`}
            className="course-thumb-img"
            loading="lazy"
            onError={() => {
              if (imgSrc !== '/images/fallback-course.jpg') {
                setImgSrc('/images/fallback-course.jpg');
              }
            }}
          />

          {/* Hover Preview Overlay */}
          {!settings.simplifiedMode && (
            <div className="course-hover-popover">
              <div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: '#d1d7dc',
                    marginBottom: '0.35rem',
                  }}
                >
                  {course.category} · {course.level}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.82rem',
                    lineHeight: 1.45,
                    color: '#ffffff',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {course.subtitle}
                </p>
              </div>
              <Link
                to={`/course/${course.slug}`}
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
              >
                View Course
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      )}

      <div className="course-card-body">
        <h3 className="course-card-title">
          <Link to={`/course/${course.slug}`}>{course.title}</Link>
        </h3>

        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {course.instructor.name} · {course.level}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
          <StarRating rating={course.rating} reviewCount={course.reviewCount} />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontSize: '0.76rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
            <Clock size={12} aria-hidden="true" />
            {course.totalHours} total hours
          </span>
          <span>· {lessonCount} lectures</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.45rem', marginTop: '0.15rem' }}>
          {course.isFree || course.price === 0 ? (
            <span style={{ fontWeight: 800, fontSize: '1.02rem', color: 'var(--text-success)' }}>
              Free
            </span>
          ) : (
            <>
              <span style={{ fontWeight: 800, fontSize: '1.02rem', color: 'var(--text-primary)' }}>
                ₹{course.price}
              </span>
              <span
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  textDecoration: 'line-through',
                }}
              >
                ₹{course.originalPrice}
              </span>
              {discountPct > 0 && (
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-success)' }}>
                  {discountPct}% off
                </span>
              )}
            </>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center', marginTop: '0.15rem' }}>
          {course.isBestseller && <span className="badge badge-bestseller">Bestseller</span>}
          {course.isNew && <span className="badge badge-brand">New</span>}
          {course.isAccessibilityCertified && (
            <span className="badge badge-a11y">
              <Accessibility size={11} aria-hidden="true" />
              Accessible
            </span>
          )}
          {certificate && (
            <span className="badge badge-brand">
              <Award size={11} aria-hidden="true" />
              Certified
            </span>
          )}
        </div>

        {enrolled && (
          <div style={{ marginTop: '0.25rem' }}>
            <div className="progress-track">
              <div
                className={`progress-fill ${progress === 100 ? 'progress-fill-complete' : ''}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-success)', marginTop: '0.18rem' }}>
              {progress}% completed
            </div>
          </div>
        )}

        <div className="course-card-footer">
          <Link to={`/course/${course.slug}`} className="btn btn-secondary btn-sm">
            View Course
          </Link>

          <button
            type="button"
            className={`btn btn-sm ${
              enrolled
                ? 'btn-outline-brand'
                : course.isFree || course.price === 0
                  ? 'btn-primary'
                  : inCart
                    ? 'btn-secondary'
                    : 'btn-primary'
            }`}
            style={{ flex: 1 }}
            onClick={handlePrimaryAction}
          >
            {enrolled ? (
              <>
                <PlayCircle size={15} aria-hidden="true" />
                {progress === 100 ? 'Review' : 'Continue'}
              </>
            ) : course.isFree || course.price === 0 ? (
              <>
                <Check size={15} aria-hidden="true" />
                Enroll Free
              </>
            ) : inCart ? (
              <>
                <ShoppingCart size={15} aria-hidden="true" />
                In Cart
              </>
            ) : (
              <>
                <ShoppingCart size={15} aria-hidden="true" />
                Add Cart
              </>
            )}
          </button>

          <button
            type="button"
            className="icon-btn"
            style={{ border: '1px solid var(--border-subtle)' }}
            aria-label={
              wishlisted
                ? `Remove ${course.title} from wishlist`
                : `Save ${course.title} to wishlist`
            }
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(course.id)}
          >
            <Heart
              size={16}
              fill={wishlisted ? 'var(--brand-primary)' : 'none'}
              color={wishlisted ? 'var(--brand-primary)' : 'var(--text-primary)'}
            />
          </button>
        </div>
      </div>
    </article>
  );
};
