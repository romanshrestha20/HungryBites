import { brand } from '../../config/brand.config';
import { Photo } from '../../shared/media/Photo';
import type { PhotoAsset } from '../../shared/media/Photo';
import { Icon } from '../../shared/ui/Icon';
import { ActionLink } from '../../shared/ui/Action';
import styles from './hero.module.css';

export function Hero({ photo, onImageSettled }: { photo?: PhotoAsset; onImageSettled: () => void }) {
  return <section className={styles.hero} id="top" aria-labelledby="hero-title">
    <div className={`wrap ${styles.content}`}>
      <div className={styles.copy}>
        <p className="kicker"><Icon name="spark" /> Authentic Nepali street food · Helsinki</p>
        <h1 id="hero-title" data-hero-reveal>{brand.headline[0]} <span>{brand.headline[1]}</span></h1>
        <p className={styles.description}>{brand.description}</p>
        <div className={styles.actions}>
          <ActionLink href="#waitlist" variant="primary">Join the waitlist <Icon name="diagonal" /></ActionLink>
          <ActionLink href="#menu">Explore menu <Icon name="down" /></ActionLink>
        </div>
      </div>
      <figure className={styles.visual}>
        <Photo asset={photo} sizes="(max-width: 760px) 100vw, (max-width: 1250px) 53vw, 700px" priority onSettled={onImageSettled} />
        {photo && <figcaption className={styles.caption}>Editorial photo</figcaption>}
      </figure>
    </div>
  </section>;
}
