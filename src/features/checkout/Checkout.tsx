import { useState } from 'react';
import { brand } from '../../config/brand.config';
import { business } from '../../config/business.config';
import { money } from '../../shared/format';
import { Button } from '../../shared/ui/Action';
import { subtotal } from '../cart';
import type { CartEntry } from '../cart';
import styles from './checkout.module.css';

type Fulfilment = 'Delivery' | 'Pickup';
export function Checkout({ entries, onBack }: { entries: CartEntry[]; onBack: () => void }) {
  const [method, setMethod] = useState<Fulfilment>('Delivery');
  const [preview, setPreview] = useState(false);
  const [instructions, setInstructions] = useState('');
  const [name, setName] = useState('');
  return <form className={styles.form} onSubmit={(event) => {
    event.preventDefault();
    setPreview(true);
    requestAnimationFrame(() => document.getElementById('preview-title')?.focus());
  }}>
    {preview
      ? <div className={styles.notice}><h3 id="preview-title" tabIndex={-1}>Confirmation preview</h3><p>This is a prototype. Your order has not been submitted and no payment has been taken.</p></div>
      : <p className="muted">Review a sample order. You won’t be asked for payment or an address.</p>}
    {preview ? <p><strong>{method}</strong>{name && <span> · {name}</span>}{instructions && <><br /><span className="muted">{instructions}</span></>}</p>
      : <fieldset><legend>How would you like your food?</legend>
        {(['Delivery', 'Pickup'] as const).map((option) => <label key={option}><input type="radio" name="fulfilment" value={option} checked={method === option} onChange={() => setMethod(option)} /> {option}</label>)}
      </fieldset>}
    <ul>{entries.map((line) => <li key={JSON.stringify([line.productId, line.variant])}><span>{line.quantity} × {line.product.name}{line.variant && ` · ${line.variant}`}</span><strong>{money(line.quantity * line.unitPrice, brand.currency, brand.locale)}</strong></li>)}</ul>
    <div className={styles.subtotal}><strong>Food subtotal</strong><strong>{money(subtotal(entries), brand.currency, brand.locale)}</strong></div>
    {method === 'Delivery' && <p className="muted">Delivery fee and coverage are pending confirmation.</p>}
    {!preview && business.reviewFields.name && <label>First name (optional)<input type="text" maxLength={70} value={name} onChange={(event) => setName(event.target.value)} /></label>}
    {!preview && business.reviewFields.instructions && <label>Kitchen instructions (optional)<textarea value={instructions} maxLength={240} onChange={(event) => setInstructions(event.target.value)} /></label>}
    {!preview && <Button type="submit" variant="primary">Review order preview</Button>}
    <Button onClick={preview ? () => setPreview(false) : onBack}>{preview ? 'Edit review' : 'Back to bag'}</Button>
  </form>;
}
