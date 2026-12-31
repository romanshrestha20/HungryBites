import { Icon } from '../../shared/ui/Icon';
import { eligibleContent } from '../../shared/publication';
import type { Approval } from '../../shared/publication';
import styles from './packaging.module.css';

interface PackagingDetail { text: string; approval: Approval }
const packagingDetails: readonly PackagingDetail[] = [];

export function Packaging() {
  const verified = packagingDetails.filter(({ approval }) => eligibleContent(approval));
  return <section className={styles.section} data-theme="nordic-light" aria-labelledby="packaging-title">
    <div className={`wrap ${styles.content}`}>
      <Icon name="cube" />
      <div><h2 id="packaging-title">Packaging & sustainability</h2>
        {verified.length ? <ul>{verified.map(({ text }) => <li key={text}>{text}</li>)}</ul>
          : <p className="muted">Packaging materials and disposal guidance are pending confirmation.</p>}
      </div>
    </div>
  </section>;
}
