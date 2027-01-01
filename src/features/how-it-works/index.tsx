import { Icon } from '../../shared/ui/Icon';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import styles from './steps.module.css';

const steps = [
  { icon: 'bag', title: 'Choose', detail: 'Explore the menu and choose your favourites.' },
  { icon: 'spark', title: 'Prepare', detail: 'Preparation details will be shared before opening.' },
  { icon: 'pin', title: 'Deliver or collect', detail: 'Delivery and pickup options are still being confirmed.' },
] as const;

export function HowItWorks() {
  return <section data-surface="day" className={styles.stepsSection} aria-labelledby="steps-title">
    <div className="wrap">
      <SectionHeading id="steps-title" title="How it works" />
      <ol className={styles.steps} data-motion-group>
        {steps.map((step, index) => <li key={step.title} data-motion-item>
          {index === 0 && <span className={styles.connector} data-motion-connector aria-hidden="true" />}
          <Icon name={step.icon} />
          <div><h3>{step.title}</h3><p className="muted">{step.detail}</p></div>
        </li>)}
      </ol>
    </div>
  </section>;
}
