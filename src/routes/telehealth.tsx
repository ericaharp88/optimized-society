import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/site";

export const Route = createFileRoute("/telehealth")({
  head: () => pageHead("Telehealth", "Telehealth provider links curated by Erica for The Optimized Society."),
  component: Telehealth,
});

function Telehealth() {
  return <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
    <div className="border-b border-foreground pb-6 mb-10">
      <div className="eyebrow text-primary mb-3">Care &amp; Wellness</div>
      <h1 className="text-5xl lg:text-7xl font-black tracking-tighter">Telehealth</h1>
    </div>
    <div className="grid md:grid-cols-2 gap-6">
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <div className="eyebrow text-primary mb-3">Telehealth provider</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Orderly Meds</h2>
      <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">Use code <strong className="font-mono text-foreground">ERICA25</strong> to save <strong className="text-foreground">$25 off</strong>.</p>
      <a href="https://orderlymeds.com?_ef_transaction_id=&oid=2&affid=1009" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Orderly Meds →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <div className="eyebrow text-primary mb-3">Peptides</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Orderly Peptides</h2>
      <a href="https://go.owc.to/2LRLN26/24X9WZ/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Orderly Peptides →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <div className="eyebrow text-primary mb-3">Telehealth</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Lumivera</h2>
      <a href="https://lumivera.com?_ef_transaction_id=&oid=10&affid=1009" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Lumivera →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <div className="eyebrow text-primary mb-3">Telehealth</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Dear Brightly</h2>
      <a href="https://www.tzca1z1u.com/2LRLN26/55M6S/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Dear Brightly →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <div className="eyebrow text-primary mb-3">Nutrition</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Persona Nutrition</h2>
      <a href="https://www.tzca1z1u.com/2LRLN26/26B6MK/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Persona Nutrition →</a>
    </section>
    </div>
    <p className="text-sm text-muted-foreground mt-6 max-w-2xl leading-relaxed">Always consult a qualified healthcare professional for medical advice and treatment decisions. Confirm discount eligibility and terms with the provider.</p>
  </div>;
}
