import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { brand } from '../../config/brand.config';
import { money } from '../../shared/format';
import { Photo } from '../../shared/media/Photo';
import { Button } from '../../shared/ui/Action';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import { filterProducts } from './catalog';
import type { Product } from './catalog';
import { productPhoto } from './photos';
import styles from './menu.module.css';

export function Menu({ products, categories, category, onCategoryChange, selected, onSelect, reducedMotion = false }: {
  products: readonly Product[];
  categories: readonly string[];
  category: string;
  onCategoryChange: (category: string) => void;
  selected: Product;
  onSelect: (product: Product) => void;
  reducedMotion?: boolean;
}) {
  const filters = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<CSSProperties>({ transform: 'scale(0,0)' });
  const [transition, setTransition] = useState<Product | undefined>(undefined);
  const previousSelection = useRef(selected);
  const outgoingTimer = useRef<number | undefined>(undefined);
  const visible = filterProducts(products, category);
  const photo = productPhoto(selected.id);
  const format = (price: number) => money(price, brand.currency, brand.locale);

  useLayoutEffect(() => {
    const group = filters.current;
    const button = group?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (!group || !button) return;
    const positionIndicator = () => {
      const groupRect = group.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      if (!groupRect.width || !buttonRect.width || !buttonRect.height) return;
      setIndicatorStyle({
        transform: `translate3d(${buttonRect.left - groupRect.left}px,${buttonRect.top - groupRect.top}px,0) scale(${buttonRect.width},${buttonRect.height})`,
      });
    };
    positionIndicator();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', positionIndicator);
      return () => window.removeEventListener('resize', positionIndicator);
    }
    const observer = new ResizeObserver(positionIndicator);
    observer.observe(group);
    group.querySelectorAll('button').forEach((filter) => observer.observe(filter));
    return () => observer.disconnect();
  }, [category]);

  const outgoing = reducedMotion ? undefined : transition;

  useLayoutEffect(() => {
    if (outgoingTimer.current !== undefined) window.clearTimeout(outgoingTimer.current);
    if (previousSelection.current.id === selected.id) return;
    const previous = previousSelection.current;
    previousSelection.current = selected;
    setTransition(previous);
    outgoingTimer.current = window.setTimeout(() => {
      setTransition(undefined);
      outgoingTimer.current = undefined;
    }, 280);
    return () => {
      if (outgoingTimer.current !== undefined) window.clearTimeout(outgoingTimer.current);
      outgoingTimer.current = undefined;
    };
  }, [selected]);

  const detail = (product: Product, phase: 'incoming' | 'outgoing' | 'current') => (
    <div key={`${product.id}-${phase}`} className={styles.detail} data-motion-preview={phase} aria-hidden={phase === 'outgoing' || undefined}>
      <p className="kicker">{product.category}</p>
      <h3>{product.name}</h3>
      {product.price !== null && <p className={styles.price}>{format(product.price)}</p>}
      {product.variants.length > 0 && <p className={styles.variant}>Options: {product.variants.join(' or ')}</p>}
      <p className={styles.previewNote}>Menu preview · Not available to order yet</p>
    </div>
  );

  return <section className={styles.menu} data-surface="day" id="menu" aria-labelledby="menu-title">
    <div className="wrap">
      <SectionHeading id="menu-title" label="Menu preview" title="A taste of Kathmandu" />
      <p className={styles.intro}>Explore all 13 dishes and their listed prices. Ordering is not available yet.</p>
      <div ref={filters} role="group" aria-label="Filter menu by category" className={styles.filters}>
        <span className={styles.indicator} style={indicatorStyle} aria-hidden="true" />
        {['All', 'Vegetarian', ...categories].map((name) => <Button key={name}
          className={styles.filterButton}
          variant="quiet" aria-pressed={category === name} onClick={() => {
            const nextProducts = filterProducts(products, name);
            if (nextProducts.length && !nextProducts.some((product) => product.id === selected.id)) onSelect(nextProducts[0]);
            onCategoryChange(name);
          }}>{name}</Button>)}
      </div>
      <div className={styles.menuGrid}>
        <ul className={styles.list} aria-label="Menu items">{visible.map((item) => <li id={`menu-item-${item.id}`} key={item.id} tabIndex={-1}>
          <button className={styles.row} aria-controls="menu-preview" aria-pressed={selected.id === item.id} onClick={() => onSelect(item)}>
            <span className={styles.rowName}><strong>{item.name}</strong><small>{item.category}{item.variants.length ? ` · ${item.variants.join(' / ')}` : ''}</small></span>
            <span className={styles.rowPrice}>{item.available && item.price !== null ? format(item.price) : 'Price to be announced'}</span>
          </button>
        </li>)}</ul>
        <article className={styles.preview} id="menu-preview" aria-live="polite" aria-label={`${selected.name} menu preview`}>
          <figure className={styles.media}>
            <div className={styles.mediaLayers}>
              {outgoing && <div key={`${outgoing.id}-outgoing`} className={styles.mediaLayer} data-motion-preview="outgoing" aria-hidden="true"><Photo asset={productPhoto(outgoing.id)} sizes="(max-width: 740px) 90vw, 36vw" /></div>}
              <div key={`${selected.id}-${outgoing ? 'incoming' : 'current'}`} className={styles.mediaLayer} data-motion-preview={outgoing ? 'incoming' : 'current'}><Photo asset={photo} sizes="(max-width: 740px) 90vw, 36vw" /></div>
            </div>
            {photo && <figcaption>Editorial photograph</figcaption>}
          </figure>
          <div className={styles.detailStack}>
            {outgoing && detail(outgoing, 'outgoing')}
            {detail(selected, outgoing ? 'incoming' : 'current')}
          </div>
        </article>
      </div>
    </div>
  </section>;
}
