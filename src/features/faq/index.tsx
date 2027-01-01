import { Disclosure } from '../../shared/ui/Disclosure';
import { SectionHeading } from '../../shared/ui/SectionHeading';
import styles from './faq.module.css';

const questions = [
  { question: 'When are you opening?', answer: 'Hungry Bites is opening soon in Helsinki. The opening date has not been confirmed.' },
  { question: 'Will delivery and pickup be available?', answer: 'Delivery and pickup are planned. Service areas, pickup location, hours and fees are still being confirmed.' },
  { question: 'Can I check allergens or dietary suitability?', answer: 'Ingredient, allergen and cross-contact information is pending kitchen verification. Confirm the details with the kitchen before ordering if you have an allergy or dietary restriction.' },
  { question: 'Can I order from this website?', answer: 'Not yet. This is a pre-launch menu preview. It does not accept orders or payments.' },
  { question: 'How can I hear when you open?', answer: 'Use the waitlist form. It is a prototype and does not save or send email addresses.' },
];

export function Faq() {
  return <section className={styles.section} id="faq" data-surface="day" aria-labelledby="faq-title"><div className={`wrap ${styles.grid}`}>
    <SectionHeading id="faq-title" title="Good to know" label="Frequently asked questions" />
    <div data-motion-group>{questions.map(({ question, answer }) => <Disclosure key={question} title={question} motionItem>{answer}</Disclosure>)}</div>
  </div></section>;
}
