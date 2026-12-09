import React, { useState } from 'react';
import { Check, CheckCircle2, CreditCard, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBSCRIPTION_PLANS, SubscriptionPlanMeta } from '../data/plansAndPaths';
import { SubscriptionBilling } from '../types/lms';

export const PricingPage: React.FC = () => {
  const { subscription, subscribeToPlan, cancelSubscription } = useApp();
  const [billing, setBilling] = useState<SubscriptionBilling>(subscription.billing || 'monthly');
  const [checkoutPlan, setCheckoutPlan] = useState<SubscriptionPlanMeta | null>(null);
  const [confirmedPlan, setConfirmedPlan] = useState<string | null>(null);

  const handleConfirmDemoSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutPlan) return;
    subscribeToPlan(checkoutPlan.id, billing);
    setConfirmedPlan(checkoutPlan.name);
    setCheckoutPlan(null);
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 2.25rem' }}>
        <span className="badge badge-brand" style={{ marginBottom: '0.65rem' }}>
          <Sparkles size={13} aria-hidden="true" />
          Flexible INR Subscription Plans
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)', margin: '0 0 0.6rem' }}>
          Choose Your LearnAble Plan
        </h1>
        <p style={{ margin: '0 0 1.4rem', color: 'var(--text-secondary)' }}>
          Subscriptions unlock multi-course access, structured learning paths, and analytics—separate from one-time individual course purchases in your Shopping Cart.
        </p>

        {/* Monthly / Yearly Toggle */}
        <div
          role="group"
          aria-label="Billing cycle"
          style={{
            display: 'inline-flex',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '999px',
            padding: '4px',
            gap: '4px',
          }}
        >
          <button
            type="button"
            className={`btn btn-sm ${billing === 'monthly' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ borderRadius: '999px' }}
            onClick={() => setBilling('monthly')}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            className={`btn btn-sm ${billing === 'yearly' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ borderRadius: '999px' }}
            onClick={() => setBilling('yearly')}
          >
            Yearly Billing (Save 20%)
          </button>
        </div>
      </div>

      {confirmedPlan && (
        <div
          role="status"
          style={{
            background: 'var(--bg-success-soft)',
            border: '1px solid #22c55e',
            borderRadius: '10px',
            padding: '1rem 1.25rem',
            marginBottom: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700 }}>
            <CheckCircle2 size={20} color="#4ade80" aria-hidden="true" />
            Subscription Confirmed: You are now on {confirmedPlan} ({billing} demo billing).
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmedPlan(null)}>
            Dismiss
          </button>
        </div>
      )}

      {/* 4 Pricing Cards */}
      <div className="grid-4" style={{ marginBottom: '3rem' }}>
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = subscription.planId === plan.id && subscription.status === 'active';
          const price = billing === 'yearly' ? plan.yearlyInr : plan.monthlyInr;

          return (
            <article
              key={plan.id}
              className={`pricing-card ${plan.featured ? 'pricing-card-featured' : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', minHeight: 26 }}>
                {plan.badge ? (
                  <span className="badge badge-brand">{plan.badge}</span>
                ) : (
                  <span />
                )}
                {isCurrent && <span className="badge badge-a11y">Current Plan</span>}
              </div>

              <div>
                <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>
                  {plan.name}
                </h2>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>{plan.tagline}</p>
              </div>

              <div style={{ paddingBlock: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800 }}>₹{price.toLocaleString('en-IN')}</span>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  /{billing === 'yearly' ? 'year' : 'month'}
                </span>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.55rem', fontSize: '0.86rem', flex: 1 }}>
                {plan.features.map((feat) => (
                  <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                    <Check size={16} color="var(--text-success)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn ${isCurrent ? 'btn-secondary' : 'btn-primary'}`}
                disabled={isCurrent}
                onClick={() => setCheckoutPlan(plan)}
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                {isCurrent ? 'Current Plan Active' : plan.monthlyInr === 0 ? 'Switch to Free' : 'Subscribe Now'}
              </button>
            </article>
          );
        })}
      </div>

      {/* Manage Current Subscription Panel */}
      <section className="card-box" style={{ marginBottom: '2.5rem' }} aria-labelledby="manage-sub-heading">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <h2 id="manage-sub-heading" style={{ margin: '0 0 0.25rem', fontSize: '1.2rem' }}>
              Manage Subscription
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Active Plan: <strong style={{ textTransform: 'capitalize' }}>{subscription.planId}</strong> ({subscription.billing}) • ₹{subscription.priceInr}/cycle • Renews {new Date(subscription.renewsAt).toLocaleDateString()}
            </p>
          </div>
          {subscription.planId !== 'free' && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={cancelSubscription}>
              Downgrade to Free Plan
            </button>
          )}
        </div>
      </section>

      {/* Pricing Comparison Table */}
      <section className="card-box" aria-labelledby="comparison-table-heading" style={{ overflowX: 'auto' }}>
        <h2 id="comparison-table-heading" style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>
          Plan Feature Comparison
        </h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-subtle)', textAlign: 'left' }}>
              <th style={{ padding: '0.75rem' }}>Feature</th>
              <th style={{ padding: '0.75rem' }}>Free</th>
              <th style={{ padding: '0.75rem' }}>Student Plus</th>
              <th style={{ padding: '0.75rem' }}>Premium</th>
              <th style={{ padding: '0.75rem' }}>Institution</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Free Courses & Transcripts', 'Included', 'Included', 'Included', 'Included'],
              ['WCAG 2.2 Accessibility Suite', 'Included', 'Included', 'Included', 'Included'],
              ['Verified PDF Certificates', 'Free Courses', 'All Eligible', 'All Courses', 'All + Bulk'],
              ['Structured Career Paths', 'Preview', 'Included', 'Full Access', 'Full Access'],
              ['Smart Study Planner', 'Basic', 'Full', 'Full + Reminders', 'Cohort Analytics'],
              ['Multi-Seat Instructor & Admin', '—', '—', '—', 'Included'],
            ].map((row) => (
              <tr key={row[0]} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem', fontWeight: 700 }}>{row[0]}</td>
                <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>{row[1]}</td>
                <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>{row[2]}</td>
                <td style={{ padding: '0.75rem', color: 'var(--brand-vibrant)', fontWeight: 600 }}>{row[3]}</td>
                <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>{row[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Demo Subscription Checkout Modal */}
      {checkoutPlan && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCheckoutPlan(null);
          }}
        >
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="sub-checkout-title">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 id="sub-checkout-title" style={{ margin: 0, fontSize: '1.35rem' }}>
                Confirm Demo Subscription: {checkoutPlan.name}
              </h2>
              <button type="button" className="icon-btn" aria-label="Close checkout dialog" onClick={() => setCheckoutPlan(null)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmDemoSubscribe} style={{ display: 'grid', gap: '1rem' }}>
              <div className="card-box" style={{ background: 'var(--bg-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>{checkoutPlan.name} ({billing})</span>
                  <span>
                    ₹{(billing === 'yearly' ? checkoutPlan.yearlyInr : checkoutPlan.monthlyInr).toLocaleString('en-IN')}
                  </span>
                </div>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Demo checkout simulation — no real card or payment is charged.
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--text-success)' }}>
                <ShieldCheck size={17} aria-hidden="true" />
                Instant activation in localStorage across your LearnAble workspace.
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setCheckoutPlan(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <CreditCard size={16} aria-hidden="true" />
                  Confirm Demo Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
