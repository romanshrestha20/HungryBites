import type { ReactNode } from 'react';
import { Icon } from './Icon';
import styles from './disclosure.module.css';

export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return <details className={styles.disclosure}>
    <summary>{title}<Icon name="plus" /></summary>
    <div>{children}</div>
  </details>;
}
