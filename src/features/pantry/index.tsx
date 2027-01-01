import { brand } from '../../config/brand.config';
import { money } from '../../shared/format';
import { Photo } from '../../shared/media/Photo';
import { Icon } from '../../shared/ui/Icon';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import { ActionLink } from '../../shared/ui/Action';
import styles from './pantry.module.css';

export function Pantry({ price, onSelect }: { price: number | null; onSelect?: () => void }) {
  return <section id="pantry" data-surface="day" className={styles.pantry} aria-labelledby="craft-title">
    <div className={`wrap ${styles.grid}`} data-motion-group>
      <figure className={styles.photo} data-motion-parallax data-motion-item>
        <Photo className={styles.parallaxImage} sizes="(max-width: 740px) 90vw, 40vw" />
        <figcaption>Product photograph coming soon</figcaption>
      </figure>
      <div className={styles.content} data-motion-item>
        <p className="kicker"><Icon name="spark" /> From the pantry</p>
        <SectionHeading id="craft-title" title="Chilly Oil" />
        <p className="muted">A pantry favourite on the menu preview. Ingredient details and a product photograph are still to come.</p>
        {price !== null && <p className={styles.price}>{money(price, brand.currency, brand.locale)}</p>}
        <ActionLink href="#menu-item-chilly-oil" onClick={onSelect}>View in menu <Icon name="diagonal" /></ActionLink>
      </div>
    </div>
  </section>;
}
