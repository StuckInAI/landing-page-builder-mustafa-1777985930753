import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './Faq.module.css';

const faqs = [
  {
    q: 'How does the 14-day free trial work?',
    a: 'Sign up for a Pro account and use all features free for 14 days. No credit card required. If you love it, enter payment details before the trial ends. If not, your account moves to the free Starter plan automatically.',
  },
  {
    q: 'Can I switch plans at any time?',
    a: 'Absolutely. Upgrade, downgrade, or cancel at any point from your account settings. Upgrades take effect immediately; downgrades apply at the end of your billing cycle.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. Lumina is SOC 2 Type II certified, uses AES-256 encryption at rest, and TLS 1.3 in transit. We never sell your data. You own everything you put into Lumina.',
  },
  {
    q: 'What integrations do you support?',
    a: 'We support 200+ integrations including GitHub, GitLab, Jira, Linear, Slack, Microsoft Teams, Figma, Notion, Google Workspace, and many more. A full list is available in our docs.',
  },
  {
    q: 'Do you offer discounts for startups or nonprofits?',
    a: 'Yes! Eligible startups (under 3 years, under $1M ARR) get 50% off Pro. Registered nonprofits get Pro at no cost for up to 10 seats. Contact us to apply.',
  },
  {
    q: 'How does the Enterprise plan differ?',
    a: 'Enterprise includes SSO/SAML, custom contracts, SLA guarantees, dedicated customer success, advanced audit logs, and optional on-premise deployment. Pricing is tailored to your team size and needs.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>FAQ</p>
          <h2 className={styles.heading}>Frequently asked questions</h2>
          <p className={styles.subheading}>Everything you need to know. Can't find an answer? Chat with us.</p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div key={i} className={clsx(styles.item, openIndex === i && styles.itemOpen)}>
              <button className={styles.question} onClick={() => toggle(i)}>
                <span>{faq.q}</span>
                <ChevronDown size={18} className={clsx(styles.chevron, openIndex === i && styles.chevronOpen)} />
              </button>
              {openIndex === i && (
                <div className={styles.answer}>
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
