import { useState } from 'react';
import { brand } from '../../config/brand.config';
import { money } from '../../shared/format';
import { Photo } from '../../shared/media/Photo';
import { Button } from '../../shared/ui/Action';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import { filterProducts } from './catalog';
import type { Product } from './catalog';
import { productPhoto } from './photos';
import styles from './menu.module.css';

export function Menu({ products, categories, selected, onSelect }: {
  products: readonly Product[];
  categories: readonly string[];
  selected: Product;
  onSelect: (product: Product) => void;
}) {
  const [category, setCategory] = useState('All');
  const visible = filterProducts(products, category);
  const photo = productPhoto(selected.id);
  const format = (price: number) => money(price, brand.currency, brand.locale);

  return <section className={styles.menu} data-surface="day" id="menu" aria-labelledby="menu-title">
    <div className="wrap">
      <SectionHeading id="menu-title" label="Menu preview" title="A taste of Kathmandu" />
      <p className={styles.intro}>Explore all 13 dishes and their listed prices. Ordering is not available yet.</p>
      <div role="group" aria-label="Filter menu by category" className={styles.filters}>
        {['All', ...categories].map((name) => <Button key={name}
          variant={category === name ? 'primary' : 'outline'} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</Button>)}
      </div>
      <div className={styles.menuGrid}>
        <ul className={styles.list} aria-label="Menu items">{visible.map((item) => <li id={`menu-item-${item.id}`} key={item.id} tabIndex={-1}>
          <button className={styles.row} aria-controls="menu-preview" aria-pressed={selected.id === item.id} onClick={() => onSelect(item)}>
            <span className={styles.rowName}><strong>{item.name}</strong><small>{item.category}{item.variants.length ? ` · ${item.variants.join(' / ')}` : ''}</small></span>
            <span className={styles.rowPrice}>{item.available && item.price !== null ? format(item.price) : 'Price to be announced'}</span>
          </button>
        </li>)}</ul>
        <article className={styles.preview} id="menu-preview" aria-live="polite" aria-label={`${selected.name} menu preview`}>
          <figure className={styles.media}><Photo asset={photo} sizes="(max-width: 740px) 90vw, 36vw" />
            {photo && <figcaption>Editorial photograph</figcaption>}
          </figure>
          <div className={styles.detail}>
            <p className="kicker">{selected.category}</p>
            <h3>{selected.name}</h3>
            {selected.price !== null && <p className={styles.price}>{format(selected.price)}</p>}
            {selected.variants.length > 0 && <p className={styles.variant}>Options: {selected.variants.join(' or ')}</p>}
            <p className={styles.previewNote}>Menu preview · Not available to order yet</p>
          </div>
        </article>
      </div>
    </div>
  </section>;
}
