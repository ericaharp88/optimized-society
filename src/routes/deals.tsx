import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/site';

export const DAILY_DEALS_URL = 'https://ericas-deals.escorsur.chatgpt.site/';

export const Route = createFileRoute('/deals')({
  staticData: { sitemap: true },
  head: () => pageHead('Daily Deals', 'See Erica’s current vendor deals, discount codes and daily promotions, updated live for Pep & Purpose by Erica.'),
  component: DailyDeals,
});

function DailyDeals() {
  return <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
    <div className="flex flex-col gap-6 border-b border-foreground pb-6 mb-8 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        <div className="eyebrow text-primary mb-3">Updated by Erica</div>
        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter">Daily Deals</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">Today’s lineup appears here directly from Erica’s live deals page, so new deals and changes show up automatically. Confirm current prices and code eligibility at checkout.</p>
      </div>
      <a href={DAILY_DEALS_URL} target="_blank" rel="noopener noreferrer sponsored" className="inline-flex shrink-0 self-start rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground md:self-auto">Open in a new tab ↗</a>
    </div>
    <iframe src={DAILY_DEALS_URL} title="Erica’s Daily Deals" data-testid="daily-deals-frame" loading="eager" allow="clipboard-write" className="block h-[1200px] md:h-[1400px] w-full rounded-2xl border border-border bg-card" />
  </div>;
}
