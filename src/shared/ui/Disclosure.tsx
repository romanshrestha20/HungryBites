import type { ReactNode } from 'react';
import { Icon } from './Icon';
import styles from './disclosure.module.css';

export function Disclosure({ title, children, motionItem = false }: { title: string; children: ReactNode; motionItem?: boolean }) {
  return <details className={styles.disclosure} data-motion-item={motionItem ? '' : undefined}>
    <summary>{title}<Icon name="plus" /></summary>
    <div className={styles.panel}><div>{children}</div></div>
  </details>;
}
