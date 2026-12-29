import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { pageHead, CatalogError, CatalogNotFound } from '@/components/site';
import { VendorCard } from '@/components/vendor-card';
import { skincareQueryOptions } from '@/lib/skincare-query';
import dearBrightlyLogo from '@/assets/dear-brightly-logo.asset.json';

export const Route = createFileRoute('/skin-care')({
  staticData: { sitemap: true },
  head: () => pageHead('Skincare', 'Explore Erica’s skincare brands and Dear Brightly, with brand links and discount codes from Pep & Purpose by Erica.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(skincareQueryOptions()),
  component: Skincare,
  errorComponent: ({ error, reset }) => <CatalogError error={error instanceof Error ? error : new Error('Unable to load skincare brands.')} reset={reset} />,
  notFoundComponent: CatalogNotFound,
});

function Skincare() {
  const { data: vendors } = useSuspenseQuery(skincareQueryOptions());
  return <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
    <div className="border-b border-foreground pb-6 mb-10">
      <div className="eyebrow text-primary mb-3">Care &amp; Skincare</div>
      <h1 className="font-serif-luxe text-5xl lg:text-7xl font-semibold">Skincare</h1>
      <p className="text-muted-foreground mt-4 leading-relaxed">My skincare brands, links, and codes — all in one place.</p>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="skincare-brands">
      {vendors.map(vendor => <VendorCard key={vendor.id} vendor={vendor} />)}
      <section className="rounded-2xl border border-border bg-card p-6 flex flex-col shadow-sm" data-testid="skincare-dear-brightly">
        <img src={dearBrightlyLogo.url} alt="Dear Brightly logo" width={240} height={80} loading="lazy" className="h-20 w-60 max-w-full object-contain object-left mb-6" />
        <div className="eyebrow text-primary mb-3">Prescription Skincare</div>
        <h2 className="font-serif-luxe text-3xl font-semibold">Dear Brightly</h2>
        <p className="text-muted-foreground mt-4 mb-6 leading-relaxed">Tailored prescription retinoid skincare, with online doctor review, personalized formulas, and delivery to your door.</p>
        <a href="https://www.tzca1z1u.com/2LRLN26/55M6S/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex self-start mt-auto rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Dear Brightly →</a>
      </section>
    </div>
    <p className="text-sm text-muted-foreground mt-6 max-w-2xl leading-relaxed">Always consult a qualified healthcare professional for medical advice and treatment decisions. Confirm discount eligibility and terms with each brand.</p>
  </div>;
}
