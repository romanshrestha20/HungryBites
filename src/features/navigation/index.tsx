import { brand } from '../../config/brand.config';
import { Icon } from '../../shared/ui/Icon';
import type { ThemeChoice } from '../theme';
import styles from './navigation.module.css';

export function Navigation({ choice, onThemeChange }: { choice: ThemeChoice; onThemeChange: (choice: ThemeChoice) => void }) {
  return <>
    <div className={styles.announcement}><span>Opening soon in Helsinki</span><a href="#waitlist">Join the waitlist <Icon name="diagonal" /></a></div>
    <header className={styles.bar}>
      <a className={styles.brand} href="#top" aria-label={`${brand.name} home`}>
        <span><Icon name="spark" /></span>{brand.name}
      </a>
      <nav aria-label="Main navigation"><a href="#menu">Menu</a><a href="#story">Our story</a><a href="#faq">FAQ</a></nav>
      <label className={styles.themeControl}>
        <span className="sr-only">Colour theme</span>
        <select className="themeSelect" value={choice} onChange={(event) => onThemeChange(event.target.value as ThemeChoice)}>
          <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
        </select>
      </label>
    </header>
  </>;
}

export function MobileWaitlistBar() {
  return <aside className={styles.dock} aria-label="Join the waitlist">
    <a className={styles.mobileCta} href="#waitlist">Join the waitlist <Icon name="diagonal" /></a>
  </aside>;
}
