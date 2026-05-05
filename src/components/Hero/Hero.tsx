import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>New: AI-powered workflows are here</span>
          <ArrowRight size={14} />
        </div>

        <h1 className={styles.heading}>
          Build remarkable
          <br />
          <span className={styles.headingGradient}>products together</span>
        </h1>

        <p className={styles.subheading}>
          Lumina brings your team's ideas, tasks, and code into one seamless workspace.
          Ship faster, collaborate smarter, and delight your customers.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.btnPrimary}>
            Start for free
            <ArrowRight size={18} />
          </a>
          <button className={styles.btnSecondary}>
            <span className={styles.playBtn}>
              <Play size={14} fill="currentColor" />
            </span>
            Watch demo
          </button>
        </div>

        <div className={styles.socialProof}>
          <div className={styles.avatars}>
            {['A','B','C','D','E'].map((letter) => (
              <div key={letter} className={styles.avatar}>{letter}</div>
            ))}
          </div>
          <p className={styles.socialText}>
            Trusted by <strong>12,000+</strong> teams worldwide
          </p>
        </div>

        <div className={styles.heroImage}>
          <div className={styles.dashboardMock}>
            <div className={styles.mockBar}>
              <span className={styles.dot} style={{ background: '#f87171' }} />
              <span className={styles.dot} style={{ background: '#fbbf24' }} />
              <span className={styles.dot} style={{ background: '#4ade80' }} />
            </div>
            <div className={styles.mockContent}>
              <div className={styles.mockSidebar}>
                {['Dashboard','Projects','Tasks','Analytics','Team','Settings'].map((item) => (
                  <div key={item} className={styles.mockSidebarItem}>{item}</div>
                ))}
              </div>
              <div className={styles.mockMain}>
                <div className={styles.mockHeader}>
                  <div className={styles.mockTitle} />
                  <div className={styles.mockSubtitle} />
                </div>
                <div className={styles.mockCards}>
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className={styles.mockCard}>
                      <div className={styles.mockCardTop} />
                      <div className={styles.mockCardLine} />
                      <div className={styles.mockCardLine} style={{ width: '60%' }} />
                    </div>
                  ))}
                </div>
                <div className={styles.mockChart}>
                  {[40, 65, 45, 80, 60, 90, 75].map((h, i) => (
                    <div key={i} className={styles.mockBar2} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
