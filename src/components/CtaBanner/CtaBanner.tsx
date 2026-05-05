import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CtaBanner.module.css';

export default function CtaBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.iconWrap}>
          <Sparkles size={28} />
        </div>
        <h2 className={styles.heading}>
          Ready to build something
          <span className={styles.headingGradient}> remarkable?</span>
        </h2>
        <p className={styles.subheading}>
          Join 12,000+ teams already using Lumina. Start free, no credit card required.
        </p>
        <div className={styles.actions}>
          <a href="#pricing" className={styles.btnPrimary}>
            Get started free
            <ArrowRight size={18} />
          </a>
          <a href="#" className={styles.btnSecondary}>
            Talk to sales
          </a>
        </div>
      </div>
    </section>
  );
}
