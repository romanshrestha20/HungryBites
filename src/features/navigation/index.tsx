import { brand } from '../../config/brand.config';
import { Icon } from '../../shared/ui/Icon';
import { ThemeSwitcher, type ThemeChoice } from '../theme';
import styles from './navigation.module.css';

export function Navigation({ resolved, onThemeChange }: { resolved: Exclude<ThemeChoice, 'system'>; onThemeChange: (choice: ThemeChoice) => void }) {
  return <>
    <div className={styles.announcement} data-scroll-chrome><span>Opening soon in Helsinki</span><a href="#waitlist">Join the waitlist <Icon name="diagonal" /></a></div>
    <header className={styles.bar} data-scroll-chrome>
      <a className={styles.brand} href="#top" aria-label={`${brand.name} home`}>
        <span><Icon name="spark" /></span>{brand.name}
      </a>
      <nav aria-label="Main navigation"><a href="#menu">Menu</a><a href="#story">Our story</a><a href="#faq">FAQ</a></nav>
      <div className={styles.themeControl}><ThemeSwitcher resolved={resolved} onChange={onThemeChange} /></div>
    </header>
  </>;
}

export function MobileWaitlistBar() {
  return <aside className={styles.dock} data-scroll-chrome aria-label="Join the waitlist">
    <a className={styles.mobileCta} href="#waitlist">Join the waitlist <Icon name="diagonal" /></a>
  </aside>;
}
