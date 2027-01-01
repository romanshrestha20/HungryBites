import { brand } from '../../config/brand.config';
import { money } from '../../shared/format';
import { Photo } from '../../shared/media/Photo';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import { ActionLink } from '../../shared/ui/Action';
import { Icon } from '../../shared/ui/Icon';
import { productPhoto } from '../menu';
import type { Product } from '../menu';
import styles from './featured.module.css';

export const signatureIds = ['chicken-momo', 'chicken-choila', 'chatpate', 'white-laphing'] as const;

export function FeaturedProducts({ products, onSelect }: { products: readonly Product[]; onSelect: (product: Product) => void }) {
  return <section className={styles.section} data-surface="night" id="signatures" aria-labelledby="signature-title">
    <div className="wrap">
      <SectionHeading id="signature-title" label="Curated from the menu" title="Street favourites" />
      <ul className={styles.grid} data-motion-group>{products.map((product) => {
        const asset = productPhoto(product.id);
        return <li key={product.id} data-motion-item>
          <figure className={styles.media}>
            <Photo asset={asset} sizes="(max-width: 600px) 50vw, 25vw" />
            {asset && <figcaption>Editorial photo</figcaption>}
          </figure>
          <div className={styles.heading}>
            <h3>{product.name}</h3>
            {product.price !== null && <span>{money(product.price, brand.currency, brand.locale)}</span>}
          </div>
          <ActionLink className={styles.link} href={`#menu-item-${product.id}`} onClick={() => onSelect(product)}>Explore dish <Icon name="diagonal" /></ActionLink>
        </li>;
      })}</ul>
    </div>
  </section>;
}
