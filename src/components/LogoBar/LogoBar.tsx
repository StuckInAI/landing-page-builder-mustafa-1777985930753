import styles from './LogoBar.module.css';

const logos = [
  'Acme Corp', 'Nova Labs', 'Stellar', 'Apex Inc', 'Horizon', 'Prism Co', 'Vertex', 'Orbit'
];

export default function LogoBar() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by innovative teams at</p>
      <div className={styles.track}>
        <div className={styles.logos}>
          {[...logos, ...logos].map((name, i) => (
            <div key={i} className={styles.logo}>{name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
