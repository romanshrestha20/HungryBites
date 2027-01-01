import { brand } from '../../config/brand.config';
import { business } from '../../config/business.config';
import { webLink } from '../../shared/format';
import { Icon } from '../../shared/ui/Icon';
import styles from './footer.module.css';

export function Footer() {
  const instagram = webLink(business.instagram);
  return <footer className={styles.footer} data-surface="night">
    <div className="wrap" data-motion-group>
      <div className={styles.info} data-motion-item>
        <div><p className="kicker"><Icon name="spark" /> Opening soon</p><p>Authentic Nepali street food · {brand.city}</p></div>
        <div className={styles.links}>
          {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
          {business.phone && <a href={`tel:${business.phone}`}>{business.phone}</a>}
          {instagram && <a href={instagram} rel="noreferrer">Instagram <Icon name="diagonal" /></a>}
          <a href="#faq">FAQ</a>
          <a href="#top">Back to top <Icon name="diagonal" /></a>
        </div>
      </div>
      <p className={styles.wordmark} data-motion-footer>{brand.name}</p>
      <p className={styles.copy} data-motion-item>© {new Date().getFullYear()} {brand.name}</p>
    </div>
  </footer>;
}
