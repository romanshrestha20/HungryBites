import { useState } from 'react';
import type { FormEvent } from 'react';
import { Icon } from '../../shared/ui/Icon';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import { prototypeWaitlistAdapter } from './adapter';
import type { WaitlistAdapter } from './adapter';
import styles from './waitlist.module.css';

export function Waitlist({ adapter = prototypeWaitlistAdapter }: { adapter?: WaitlistAdapter }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const email = new FormData(form).get('email');
    if (typeof email !== 'string') return;
    setBusy(true);
    try {
      const result = await adapter.submit(email.trim());
      setMessage(result.status === 'accepted'
        ? 'Your request was accepted by the configured waitlist service.'
        : 'Prototype only. No email was saved or sent, and no waitlist signup was recorded.');
      form.reset();
    } catch {
      setMessage('The waitlist service is unavailable. No signup was recorded.');
    } finally {
      setBusy(false);
    }
  }

  return <section className={styles.section} id="waitlist" aria-labelledby="waitlist-title">
    <div className={`wrap ${styles.layout}`} data-motion-group>
      <div className={styles.copy} data-motion-item>
        <p className="kicker">Opening soon · Helsinki</p>
        <SectionHeading id="waitlist-title" title="Be first to hear." label="A little Kathmandu, coming your way" />
        <p className={styles.description}>Get an update when Hungry Bites is ready to open.</p>
      </div>
      <form className={styles.form} data-motion-item onSubmit={(event) => void submit(event)}>
        <label htmlFor="waitlist-email">Email address</label>
        <div className={styles.field}>
          <input id="waitlist-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          <button type="submit" disabled={busy}>{busy ? 'Checking…' : 'Join the waitlist'} <Icon name="diagonal" /></button>
        </div>
        <p className={styles.notice}>Prototype form. It validates in your browser and does not save or send email addresses.</p>
        <p className={styles.result} role="status" aria-live="polite">{message}</p>
      </form>
    </div>
  </section>;
}
