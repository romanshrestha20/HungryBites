import type { ReactNode } from 'react';
import styles from './section-heading.module.css';

export function SectionHeading({ id, label, title, children }: { id: string; label?: string; title: string; children?: ReactNode }) {
  return <div className={styles.heading}>
    <div>{label && <p className="kicker">{label}</p>}<h2 id={id} tabIndex={-1} data-motion-heading>{title}</h2></div>
    {children && <div className={styles.aside}>{children}</div>}
  </div>;
}
