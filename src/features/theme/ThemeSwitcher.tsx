import { Icon } from '../../shared/ui/Icon';
import type { ThemeChoice } from './useTheme';
import styles from './theme-switcher.module.css';

const choices: { value: ThemeChoice; label: string; icon?: 'sun' | 'moon' }[] = [
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
  { value: 'system', label: 'System' },
];

export function ThemeSwitcher({ choice, onChange }: { choice: ThemeChoice; onChange: (choice: ThemeChoice) => void }) {
  return <div className={styles.switcher} role="group" aria-label="Colour theme" data-choice={choice}>
    <span className={styles.indicator} aria-hidden="true" />
    {choices.map(({ value, label, icon }) => <button
      className={styles.option}
      key={value}
      type="button"
      aria-label={`${label} theme`}
      aria-pressed={choice === value}
      onClick={() => onChange(value)}
    >
      {icon && <Icon className={styles.icon} name={icon} />}
      <span>{label}</span>
    </button>)}
  </div>;
}
