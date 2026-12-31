import { eligibleContent } from '../../shared/publication';
import type { Approval } from '../../shared/publication';
import { SectionHeading } from '../../shared/ui/SectionHeading';

interface Offer {
  approval: Approval;
  title: string;
  terms: string;
}
const currentOffer: Offer | undefined = undefined;

export function LaunchOffer({ offer = currentOffer, today }: { offer?: Offer; today?: string } = {}) {
  if (!offer || !eligibleContent(offer.approval, today) || !offer.title.trim() || !offer.terms.trim()) return null;

  return <section className="utility-section" data-theme="nordic-dark" aria-labelledby="offer-title">
    <div className="wrap"><SectionHeading id="offer-title" label="Launch offer" title={offer.title} /><p>{offer.terms}</p></div>
  </section>;
}
