import { brand } from '../../config/brand.config';
import { money } from '../../shared/format';
import { Button } from '../../shared/ui/Action';
import { Icon } from '../../shared/ui/Icon';
import { productPhoto } from '../menu';
import { lineKey, maxQuantity, subtotal } from './cart';
import type { CartEntry } from './cart';
import styles from './bag.module.css';

export function Bag({ entries, onChange, onContinue, onCheckout }: {
  entries: CartEntry[]; onChange: (key: string, quantity: number) => void; onContinue: () => void; onCheckout: () => void;
}) {
  if (!entries.length) return <div className={styles.empty}>
    <Icon name="bag" /><h3>Your bag is empty.</h3>
    <p className="muted">Find something you feel like eating.</p>
    <Button variant="primary" onClick={onContinue}>Explore the menu <Icon name="right" /></Button>
  </div>;
  const format = (amount: number) => money(amount, brand.currency, brand.locale);
  return <>
    <ul className={styles.lines}>
      {entries.map((line) => {
        const key = lineKey(line);
        const photo = productPhoto(line.productId);
        const name = [line.product.name, line.variant].filter(Boolean).join(' · ');
        return <li key={key} className={styles.line}>
          <div className={styles.thumbnail}>{photo ? <img src={photo.variants?.[0]?.src ?? photo.src} alt="" /> : <Icon name="spark" />}</div>
          <div>
            <strong>{name}</strong><p className="muted">{format(line.unitPrice)} each</p>
            <div className={styles.quantity} role="group" aria-label={`Quantity for ${name}`}>
              <button aria-label={`Decrease ${name}`} onClick={() => onChange(key, line.quantity - 1)}><Icon name="minus" /></button>
              <span>{line.quantity}</span>
              <button aria-label={`Increase ${name}`} disabled={line.quantity >= maxQuantity} onClick={() => onChange(key, line.quantity + 1)}><Icon name="plus" /></button>
            </div>
          </div>
          <div className={styles.price}><strong>{format(line.quantity * line.unitPrice)}</strong><Button variant="quiet" aria-label={`Remove ${name}`} onClick={() => onChange(key, 0)}>Remove</Button></div>
        </li>;
      })}
    </ul>
    <div className={styles.total}><span>Subtotal</span><strong aria-live="polite">{format(subtotal(entries))}</strong></div>
    <div className={styles.actions}><Button variant="primary" onClick={onCheckout}>Proceed to Order <Icon name="right" /></Button><Button variant="quiet" onClick={onContinue}>Continue shopping</Button></div>
  </>;
}
