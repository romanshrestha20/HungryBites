import { brand } from '../../config/brand.config';
import { Photo } from '../../shared/media/Photo';
import type { PhotoAsset } from '../../shared/media/Photo';
import { Icon } from '../../shared/ui/Icon';
import { ActionLink } from '../../shared/ui/Action';
import styles from './hero.module.css';

export function Hero({ photo }: { photo?: PhotoAsset }) {
  return <section className={styles.hero} id="top" aria-labelledby="hero-title">
    <div className={`wrap ${styles.content}`}>
      <div className={styles.copy}>
        <p className="kicker"><Icon name="spark" /> Authentic Nepali street food · Helsinki</p>
        <h1 id="hero-title" data-motion-heading>{brand.headline[0]} <span>{brand.headline[1]}</span></h1>
        <p className={styles.description} data-hero-item>{brand.description}</p>
        <div className={styles.actions} data-hero-item>
          <ActionLink href="#waitlist" variant="primary">Join the waitlist <Icon name="diagonal" /></ActionLink>
          <ActionLink href="#menu">Explore menu <Icon name="down" /></ActionLink>
        </div>
      </div>
      <figure className={styles.visual} data-motion-parallax>
        <Photo asset={photo} className={styles.parallaxImage} sizes="(max-width: 760px) 100vw, (max-width: 1250px) 53vw, 700px" priority />
        {photo && <figcaption className={styles.caption}>Editorial photo</figcaption>}
      </figure>
    </div>
  </section>;
}
