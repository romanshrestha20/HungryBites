import { Icon } from '../../shared/ui/Icon';
import type { ThemeChoice } from './useTheme';
import styles from './theme-switcher.module.css';

const choices: { value: Exclude<ThemeChoice, 'system'>; label: string; icon: 'sun' | 'moon' }[] = [
  { value: 'light', label: 'Use light theme', icon: 'sun' },
  { value: 'dark', label: 'Use dark theme', icon: 'moon' },
];

export function ThemeSwitcher({ resolved, onChange }: { resolved: Exclude<ThemeChoice, 'system'>; onChange: (choice: Exclude<ThemeChoice, 'system'>) => void }) {
  return <div className={styles.switcher} role="group" aria-label="Colour theme" data-theme={resolved}>
    <span className={styles.indicator} aria-hidden="true" />
    {choices.map(({ value, label, icon }) => <button
      className={styles.option}
      key={value}
      type="button"
      aria-label={label}
      aria-pressed={resolved === value}
      onClick={() => onChange(value)}
    >
      <Icon className={styles.icon} name={icon} />
    </button>)}
  </div>;
}
