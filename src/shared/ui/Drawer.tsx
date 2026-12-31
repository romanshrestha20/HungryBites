import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Icon } from './Icon';
import styles from './ui.module.css';

export function Drawer({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const trigger = document.activeElement;
    dialog.showModal();
    heading.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, [open]);

  useEffect(() => {
    if (open) heading.current?.focus();
  }, [open, title]);

  return <dialog ref={ref} className={styles.drawer} aria-labelledby="drawer-title"
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => { if (event.target === event.currentTarget) {
      const area = event.currentTarget.getBoundingClientRect();
      if (event.clientX < area.left || event.clientX > area.right || event.clientY < area.top || event.clientY > area.bottom) onClose();
    } }}>
    <div className={styles.drawerHead}>
      <h2 id="drawer-title" tabIndex={-1} ref={heading}>{title}</h2>
      <button className={styles.iconButton} aria-label="Close order drawer" onClick={onClose}><Icon name="close" /></button>
    </div>
    {open && children}
  </dialog>;
}
