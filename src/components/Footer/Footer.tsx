import { Zap, Twitter, Github, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

const navGroups = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'API Reference', 'Community', 'Templates', 'Security'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span>Lumina</span>
            </div>
            <p className={styles.tagline}>
              The workspace where modern teams build and ship remarkable products.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className={styles.social} aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className={styles.social} aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className={styles.nav}>
            {navGroups.map((group) => (
              <div key={group.title} className={styles.navGroup}>
                <h4 className={styles.navTitle}>{group.title}</h4>
                <ul className={styles.navList}>
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.navLink}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} Lumina, Inc. All rights reserved.</p>
          <p className={styles.madeWith}>Built with ❤️ for teams everywhere</p>
        </div>
      </div>
    </footer>
  );
}
