import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import styles from './ui.module.css';

type Variant = 'primary' | 'outline' | 'quiet';
type StyleProps = { variant?: Variant; className?: string };

export function Button({ variant = 'outline', className = '', type = 'button', ...props }: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={`${styles.action} ${styles[variant]} ${className}`} {...props} />;
}
export function ActionLink({ variant = 'outline', className = '', ...props }: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`${styles.action} ${styles[variant]} ${className}`} {...props} />;
}
