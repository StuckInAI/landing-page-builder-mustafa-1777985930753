import { Zap, Shield, BarChart2, Globe, Lock, Layers } from 'lucide-react';
import clsx from 'clsx';
import styles from './Features.module.css';

const features = [
  {
    Icon: Zap,
    title: 'Lightning Fast',
    description: 'Sub-second response times mean your team never waits. Built on edge infrastructure for global performance.',
    accent: 'var(--color-primary)',
  },
  {
    Icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption. Your data stays yours, always.',
    accent: 'var(--color-accent)',
  },
  {
    Icon: BarChart2,
    title: 'Deep Analytics',
    description: 'Understand how your team works with real-time dashboards, custom reports, and trend analysis.',
    accent: '#fbbf24',
  },
  {
    Icon: Globe,
    title: 'Global Collaboration',
    description: 'Work across time zones with async tools, smart notifications, and automatic localization.',
    accent: '#4ade80',
  },
  {
    Icon: Lock,
    title: 'Granular Permissions',
    description: 'Control exactly who can see and do what. Role-based access, SSO, and audit logs included.',
    accent: '#f87171',
  },
  {
    Icon: Layers,
    title: '200+ Integrations',
    description: 'Connect to GitHub, Slack, Figma, Jira, and hundreds more. If your team uses it, we support it.',
    accent: '#a78bfa',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Features</p>
          <h2 className={styles.heading}>Everything your team needs</h2>
          <p className={styles.subheading}>
            Lumina replaces a dozen tools with one beautifully integrated workspace.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature, i) => (
            <div key={i} className={clsx(styles.card, i === 0 && styles.cardFeatured)}>
              <div
                className={styles.iconWrap}
                style={{ background: `${feature.accent}18`, color: feature.accent }}
              >
                <feature.Icon size={22} />
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
