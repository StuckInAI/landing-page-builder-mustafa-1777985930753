import { Check } from 'lucide-react';
import clsx from 'clsx';
import styles from './Pricing.module.css';
import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for small teams and side projects getting off the ground.',
    features: [
      'Up to 5 team members',
      '3 active projects',
      '1GB storage',
      'Basic analytics',
      'Community support',
    ],
    cta: 'Get started free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'per seat / month',
    description: 'For growing teams that need more power, integrations, and insights.',
    features: [
      'Unlimited team members',
      'Unlimited projects',
      '50GB storage',
      'Advanced analytics',
      'Priority support',
      '200+ integrations',
      'AI-powered suggestions',
    ],
    cta: 'Start 14-day trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    description: 'Tailored for large orgs with compliance, security, and scale requirements.',
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'Custom contracts & SLA',
      'Dedicated success manager',
      'Audit logs & compliance',
      'On-premise option',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Pricing</p>
          <h2 className={styles.heading}>Simple, transparent pricing</h2>
          <p className={styles.subheading}>
            No hidden fees. No surprise bills. Just honest pricing that scales with your team.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, i) => (
            <div key={i} className={clsx(styles.card, plan.highlighted && styles.cardHighlighted)}>
              {plan.highlighted && (
                <div className={styles.badge}>Most Popular</div>
              )}
              <div className={styles.cardTop}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.priceRow}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.period}>{plan.period}</span>
                </div>
                <p className={styles.desc}>{plan.description}</p>
              </div>
              <ul className={styles.features}>
                {plan.features.map((f, j) => (
                  <li key={j} className={styles.feature}>
                    <Check size={16} className={styles.checkIcon} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={clsx(styles.cta, plan.highlighted && styles.ctaHighlighted)}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
