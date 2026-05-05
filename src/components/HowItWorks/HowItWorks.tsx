import { UserPlus, Rocket, TrendingUp } from 'lucide-react';
import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    Icon: UserPlus,
    title: 'Sign up in seconds',
    description: 'Create your workspace in under a minute. No credit card required. Invite your team with a single link.',
  },
  {
    number: '02',
    Icon: Rocket,
    title: 'Set up your projects',
    description: 'Import existing work, connect your tools, and customize workflows to match how your team actually operates.',
  },
  {
    number: '03',
    Icon: TrendingUp,
    title: 'Ship and improve',
    description: 'Track progress in real time, celebrate wins, and use data-driven insights to keep leveling up.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>How it works</p>
          <h2 className={styles.heading}>Up and running in minutes</h2>
          <p className={styles.subheading}>
            No lengthy onboarding, no professional services required.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.stepNumber}>{step.number}</div>
                {i < steps.length - 1 && <div className={styles.stepLine} />}
              </div>
              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>
                  <step.Icon size={22} />
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
