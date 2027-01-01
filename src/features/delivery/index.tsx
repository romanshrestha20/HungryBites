import { business } from '../../config/business.config';
import { Icon } from '../../shared/ui/Icon';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import styles from './delivery.module.css';

export function Delivery() {
  return <section id="delivery" data-surface="night" className={styles.delivery} aria-labelledby="delivery-title">
    <div className="wrap">
      <SectionHeading id="delivery-title" title="Delivery & pickup" label="Helsinki" >
        <p>Opening details are still being confirmed. We will publish delivery and pickup information before service begins.</p>
      </SectionHeading>
      <div className={styles.grid} data-motion-group>
        <div data-motion-item><h3><Icon name="pin" /> Planned delivery areas</h3>
          <ul>{business.deliveryZones.map((area) => <li key={area}>{area}</li>)}</ul>
          <p>Planned areas only · coverage is not yet confirmed.</p>
          <dl>
            <div><dt>Delivery fee</dt><dd>{business.deliveryFee ?? 'To be confirmed'}</dd></div>
            <div><dt>Minimum order</dt><dd>{business.minimumOrder ?? 'To be confirmed'}</dd></div>
          </dl>
        </div>
        <div data-motion-item><h3><Icon name="bag" /> Pickup</h3>
          <dl>
            <div><dt>Pickup address</dt><dd>{business.pickupAddress ?? 'To be confirmed'}</dd></div>
            <div><dt>Hours</dt><dd>{business.operatingHours ?? 'To be confirmed'}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  </section>;
}
