import { useRef, useState } from 'react';
import { Navigation, MobileWaitlistBar } from '../features/navigation';
import { Hero } from '../features/hero';
import { catalog, categories, findProduct, Menu, productPhoto } from '../features/menu';
import type { Product } from '../features/menu';
import { Pantry } from '../features/pantry';
import { FeaturedProducts, signatureIds } from '../features/featured-products';
import { HowItWorks } from '../features/how-it-works';
import { Kitchen } from '../features/kitchen';
import { Faq } from '../features/faq';
import { Delivery } from '../features/delivery';
import { Footer } from '../features/footer';
import { Waitlist } from '../features/waitlist';
import { useTheme } from '../features/theme';
import { useMedia, usePageMotion } from '../motion/useMotion';
import { ErrorBoundary } from '../shared/ui/ErrorBoundary';
import { experience } from '../config/experience.config';

const orderableCatalog = catalog.filter((product) => product.price !== null);
const orderableCategories = categories.filter((category) => orderableCatalog.some((product) => product.category === category));
const firstProduct = orderableCatalog[0];
const signatures = signatureIds.flatMap((id) => {
  const product = findProduct(id);
  return product ? [product] : [];
});
const heroPhoto = productPhoto('chicken-momo');

function FunctionalError() {
  return <div className="wrap" role="alert"><p>This section couldn’t load.</p><button type="button" onClick={() => location.reload()}>Reload page</button></div>;
}

export function App() {
  const root = useRef<HTMLElement>(null);
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const compact = useMedia(`(max-width: ${experience.compactWidth}px)`);
  const [imageReady, setImageReady] = useState(!heroPhoto);
  const [selected, setSelected] = useState<Product>(firstProduct);
  const { resolved, setChoice } = useTheme();
  usePageMotion(root, reduced, compact, imageReady);
  const oil = findProduct('chilly-oil');

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navigation resolved={resolved} onThemeChange={setChoice} />
    <main ref={root} id="main" tabIndex={-1}>
      <Hero photo={heroPhoto} onImageSettled={() => setImageReady(true)} />
      <FeaturedProducts products={signatures} onSelect={setSelected} />
      <HowItWorks />
      <ErrorBoundary fallback={<FunctionalError />}>
        <Menu products={orderableCatalog} categories={orderableCategories} selected={selected} onSelect={setSelected} />
      </ErrorBoundary>
      <Kitchen />
      <Pantry price={oil?.price ?? null} />
      <Delivery />
      <Faq />
      <Waitlist />
    </main>
    <Footer />
    <MobileWaitlistBar />
  </>;
}
