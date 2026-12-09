import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShoppingCart, Tag, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse } from '../data/courses';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { courses, cart, removeFromCart, checkoutCart, pushToast } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  const cartCourses = courses.filter((c) => cart.includes(c.id));
  const subtotal = cartCourses.reduce((sum, c) => sum + c.price, 0);
  const discountRate = appliedCoupon ? 1 : 0;
  const total = subtotal * (1 - discountRate);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'LEARNABLE100' || code === 'ACCESS2026') {
      setAppliedCoupon(code);
      pushToast('Accessibility Scholarship Applied', `${code} unlocked 100% savings on your cart!`);
    } else {
      pushToast('Invalid coupon code', 'Try LEARNABLE100 or ACCESS2026 for 100% scholarship demo access.', 'warning');
    }
  };

  const handleCompleteCheckout = () => {
    const result = checkoutCart(appliedCoupon || undefined);
    if (result.enrolledCount > 0) {
      navigate('/my-learning');
    }
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 1.5rem' }}>
        Shopping Cart ({cartCourses.length})
      </h1>

      {cartCourses.length === 0 ? (
        <div className="card-box" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <ShoppingCart size={40} color="var(--brand-vibrant)" style={{ margin: '0 auto 0.75rem' }} aria-hidden="true" />
          <h2 style={{ margin: '0 0 0.5rem' }}>Your cart is empty</h2>
          <p style={{ margin: '0 0 1.25rem', color: 'var(--text-muted)' }}>
            Keep shopping to find accessible one-time purchase courses or explore Subscription Plans.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/courses" className="btn btn-primary">Explore Courses</Link>
            <Link to="/pricing" className="btn btn-secondary">Subscription Plans</Link>
          </div>
        </div>
      ) : (
        <div className="course-detail-layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cartCourses.map((course) => (
              <article
                key={course.id}
                className="card-box"
                style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
              >
                <div style={{ flex: '1 1 280px' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-vibrant)' }}>
                    {course.category}
                  </div>
                  <h2 style={{ margin: '0.2rem 0', fontSize: '1.1rem' }}>
                    <Link to={`/course/${course.slug}`}>{course.title}</Link>
                  </h2>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    By {course.instructor.name} • {getAllLessonsForCourse(course).length} YouTube lessons • {course.totalHours}h
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>₹{course.price}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                      ₹{course.originalPrice}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Remove ${course.title} from cart`}
                    onClick={() => removeFromCart(course.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="card-box" aria-label="Order summary">
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)' }}>One-Time Course Purchase Total:</div>
            <div style={{ fontSize: '2.1rem', fontWeight: 800, margin: '0.25rem 0 1rem' }}>
              ₹{total.toFixed(0)}
            </div>

            {appliedCoupon && (
              <div className="badge badge-a11y" style={{ marginBottom: '1rem', padding: '0.4rem 0.65rem' }}>
                <CheckCircle2 size={14} aria-hidden="true" />
                Coupon {appliedCoupon} applied (100% off)
              </div>
            )}

            <button
              type="button"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginBottom: '0.65rem' }}
              onClick={handleCompleteCheckout}
            >
              Complete Demo Enrollment
            </button>
            <p style={{ margin: '0 0 1rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Simulated demonstration checkout — no real payment is processed.
            </p>

            <form onSubmit={handleApplyCoupon} style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.45rem' }}>
                <Tag size={14} style={{ display: 'inline', marginRight: 5 }} aria-hidden="true" />
                Demo Coupon Code
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Try LEARNABLE100"
                  aria-label="Promo coupon code"
                  className="field-input"
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  Apply
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
};
