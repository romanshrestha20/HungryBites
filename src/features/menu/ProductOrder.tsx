import { useId, useRef, useState } from 'react';
import { brand } from '../../config/brand.config';
import { money } from '../../shared/format';
import { Button } from '../../shared/ui/Action';
import { Icon } from '../../shared/ui/Icon';
import type { Product } from './catalog';
import styles from './menu.module.css';

export function ProductOrder({ product, onAdd, compact = false }: {
  product: Product;
  onAdd: (id: string, variant?: string) => void;
  compact?: boolean;
}) {
  const field = useId();
  const firstOption = useRef<HTMLInputElement>(null);
  const [variant, setVariant] = useState<string>();
  const [needsVariant, setNeedsVariant] = useState(false);
  if (!product.available || product.price === null) return <p className="muted">Currently unavailable</p>;

  const hasVariants = product.variants.length > 0;
  return <div className={styles.order}>
    {hasVariants && <fieldset className={styles.variants} aria-describedby={needsVariant ? `${field}-error` : undefined}>
      <legend>Choose a variant</legend>
      {product.variants.map((option, index) => <label key={option}>
        <input ref={index === 0 ? firstOption : undefined} type="radio" name={field} value={option} checked={variant === option}
          onChange={() => { setVariant(option); setNeedsVariant(false); }} />
        {option}
      </label>)}
    </fieldset>}
    {needsVariant && <p id={`${field}-error`} className={styles.feedback} role="alert">Choose an option first.</p>}
    <Button variant={compact ? 'outline' : 'primary'} onClick={() => {
      if (hasVariants && !variant) {
        setNeedsVariant(true);
        firstOption.current?.focus();
        return;
      }
      onAdd(product.id, variant);
    }}>{compact ? 'Add to bag' : `Add to Bag · ${money(product.price, brand.currency, brand.locale)}`} <Icon name="plus" /></Button>
  </div>;
}
