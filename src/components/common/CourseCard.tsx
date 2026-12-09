import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  Award,
  Check,
  Clock,
  Heart,
  PlayCircle,
  ShoppingCart,
  Users,
  Youtube,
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

  const [imgSrc, setImgSrc] = useState(course.thumbnailUrl || '/images/fallback-course.svg');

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
              ? { minWidth: '260px', flex: '0 0 290px' }
              : undefined
          }
        >
          <img
            src={imgSrc}
            alt={`${course.title} illustration`}
            className="course-thumb-img"
            loading="lazy"
            onError={() => {
              if (imgSrc !== '/images/fallback-course.svg') {
                setImgSrc('/images/fallback-course.svg');
              }
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              fontSize: '0.7rem',
              fontWeight: 700,
              background: 'rgba(16, 13, 32, 0.85)',
              color: '#ffffff',
              padding: '0.2rem 0.55rem',
              borderRadius: '4px',
              border: '1px solid rgba(197,185,220,0.28)',
            }}
          >
            {course.category}
          </span>
          <span
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.7rem',
              fontWeight: 700,
              background: 'rgba(16, 13, 32, 0.85)',
              color: '#ffffff',
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
            }}
          >
            <Youtube size={13} color="#fbbf24" aria-hidden="true" />
            {lessonCount} lectures
          </span>
        </div>
      )}

      <div className="course-card-body">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {course.isBestseller && <span className="badge badge-bestseller">Bestseller</span>}
          {course.isNew && <span className="badge badge-brand">New Course</span>}
          {course.isAccessibilityCertified && (
            <span className="badge badge-a11y">
              <Accessibility size={12} aria-hidden="true" />
              WCAG 2.2
            </span>
          )}
          {certificate && (
            <span className="badge badge-brand">
              <Award size={12} aria-hidden="true" />
              Certified
            </span>
          )}
        </div>

        <h3 className="course-card-title">
          <Link to={`/course/${course.slug}`}>{course.title}</Link>
        </h3>

        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {course.instructor.name}
        </p>

        {!settings.simplifiedMode && (
          <p
            style={{
              margin: 0,
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {course.subtitle}
          </p>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
          <StarRating rating={course.rating} reviewCount={course.reviewCount} />
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
            }}
          >
            <Users size={12} aria-hidden="true" />
            {course.studentsEnrolled.toLocaleString()}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.65rem',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
            <Clock size={12} aria-hidden="true" />
            {course.totalHours}h
          </span>
          <span>• {lessonCount} lectures</span>
          <span>• {course.level}</span>
        </div>

        {enrolled && (
          <div style={{ marginTop: '0.25rem' }}>
            <div className="progress-track">
              <div
                className={`progress-fill ${progress === 100 ? 'progress-fill-complete' : ''}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-success)', marginTop: '0.2rem' }}>
              {progress}% completed
            </div>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.15rem' }}>
          {course.isFree || course.price === 0 ? (
            <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-success)' }}>
              Free
            </span>
          ) : (
            <>
              <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>₹{course.price}</span>
              <span
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  textDecoration: 'line-through',
                }}
              >
                ₹{course.originalPrice}
              </span>
              {discountPct > 0 && (
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-success)' }}>
                  {discountPct}% off
                </span>
              )}
            </>
          )}
        </div>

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
              size={17}
              fill={wishlisted ? 'var(--brand-vibrant)' : 'none'}
              color={wishlisted ? 'var(--brand-vibrant)' : 'var(--text-primary)'}
            />
          </button>
        </div>
      </div>
    </article>
  );
};
