import { Photo } from '../../shared/media/Photo';
import { storyPhoto } from './media';
import styles from './kitchen.module.css';

const story = {
  title: 'Kathmandu, at heart.',
  body: 'Hungry Bites is bringing a taste of Kathmandu to Helsinki. The dishes and stories here are a preview as we get ready to open.',
};
export function Kitchen() {
  return <section data-surface="night" className={styles.section} id="story" aria-labelledby="kitchen-title">
    <div className={`wrap ${styles.grid}`} data-motion-group>
      <div className={styles.copy} data-motion-item>
        <p className="kicker">Our story</p>
        <h2 id="kitchen-title" data-motion-heading>{story.title}</h2>
        <p>{story.body}</p>
      </div>
      <figure className={styles.figure} data-motion-item>
        <div className={styles.image} data-motion-parallax><Photo asset={storyPhoto} className={styles.parallaxImage} sizes="(max-width: 740px) 90vw, 50vw" /></div>
        <figcaption>Editorial table photograph</figcaption>
      </figure>
    </div>
  </section>;
}
