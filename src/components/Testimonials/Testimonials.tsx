import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'Head of Engineering',
    company: 'Nova Labs',
    avatar: 'SC',
    quote: 'Lumina cut our sprint planning time in half. The AI suggestions are eerily good — it feels like it already knows our team.',
  },
  {
    name: 'Marcus Johnson',
    role: 'CEO',
    company: 'Stellar Inc',
    avatar: 'MJ',
    quote: "We've tried every project management tool out there. Lumina is the first one that our entire team actually uses consistently.",
  },
  {
    name: 'Priya Patel',
    role: 'Product Manager',
    company: 'Apex',
    avatar: 'PP',
    quote: 'The analytics dashboard alone is worth the subscription. We shipped 40% more features this quarter after switching.',
  },
  {
    name: 'Tom Eriksson',
    role: 'CTO',
    company: 'Horizon',
    avatar: 'TE',
    quote: 'Security-first design and SOC 2 compliance made Lumina the easy choice for our enterprise. Implementation took two days.',
  },
  {
    name: 'Aisha Williams',
    role: 'Design Lead',
    company: 'Prism Co',
    avatar: 'AW',
    quote: 'Finally, a tool that bridges design and development. Figma integration is seamless and the UX is just beautiful.',
  },
  {
    name: 'David Kim',
    role: 'Engineering Manager',
    company: 'Vertex',
    avatar: 'DK',
    quote: 'Onboarding a 50-person team took less than a week. The documentation is stellar and support actually responds.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Testimonials</p>
          <h2 className={styles.heading}>Loved by teams everywhere</h2>
          <p className={styles.subheading}>
            Don't take our word for it — hear from the teams who ship with Lumina.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              <Quote size={20} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
