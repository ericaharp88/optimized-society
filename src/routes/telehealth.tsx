import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/site";
import orderlyMedsLogo from "@/assets/orderly-meds-logo.asset.json";
import orderlyPeptidesLogo from "@/assets/orderly-peptides-logo.asset.json";
import lumiveraLogo from "@/assets/lumivera-logo.asset.json";
import dearBrightlyLogo from "@/assets/dear-brightly-logo.asset.json";
import personaLogo from "@/assets/persona-nutrition-logo.asset.json";
import sirWellnessLogo from "@/assets/sir-wellness-logo.asset.json";

export const Route = createFileRoute("/telehealth")({staticData: { sitemap: true },
  head: () => pageHead("Telehealth", "Telehealth provider links curated by Erica for Pep & Purpose by Erica."),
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
      <img src={orderlyMedsLogo.url} alt="Orderly Meds logo" width={240} height={80} fetchPriority="high" className="h-20 w-60 max-w-full object-contain object-left mb-6" />
      <div className="eyebrow text-primary mb-3">Telehealth provider</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Orderly Meds</h2>
      <p className="text-muted-foreground mt-4 leading-relaxed">Online GLP-1 weight-management care with virtual provider consultations, personalized plans, and medication delivery.</p>
      <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">Use code <strong className="font-mono text-foreground">ERICA25</strong> to save <strong className="text-foreground">$25 off</strong>.</p>
      <a href="https://orderlymeds.com?_ef_transaction_id=&oid=2&affid=1009" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Orderly Meds →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <img src={orderlyPeptidesLogo.url} alt="Orderly Peptides logo" width={240} height={80} className="h-20 w-60 max-w-full object-contain object-left mb-6" />
      <div className="eyebrow text-primary mb-3">Peptides</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Orderly Peptides</h2>
      <p className="text-muted-foreground mt-4 leading-relaxed">Provider-prescribed peptide care with pharmacy-prepared, pre-mixed vials and dosing instructions, delivered to your door.</p>
      <a href="https://go.owc.to/2LRLN26/24X9WZ/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Orderly Peptides →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <img src={lumiveraLogo.url} alt="Lumivera logo" width={240} height={80} loading="lazy" className="h-20 w-60 max-w-full object-contain object-left mb-6" />
      <div className="eyebrow text-primary mb-3">Telehealth</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Lumivera</h2>
      <p className="text-muted-foreground mt-4 leading-relaxed">Online hormonal care for perimenopause, menopause, and beyond, with clinician-reviewed intake and treatment delivery when appropriate.</p>
      <a href="https://lumivera.com?_ef_transaction_id=&oid=10&affid=1009" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Lumivera →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <img src={dearBrightlyLogo.url} alt="Dear Brightly logo" width={240} height={80} loading="lazy" className="h-20 w-60 max-w-full object-contain object-left mb-6" />
      <div className="eyebrow text-primary mb-3">Telehealth</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Dear Brightly</h2>
      <p className="text-muted-foreground mt-4 leading-relaxed">Tailored prescription retinoid skincare, with online doctor review, personalized formulas, and delivery to your door.</p>
      <a href="https://www.tzca1z1u.com/2LRLN26/55M6S/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Dear Brightly →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <img src={personaLogo.url} alt="Persona Nutrition logo" width={240} height={80} loading="lazy" className="h-20 w-60 max-w-full object-contain object-left mb-6" />
      <div className="eyebrow text-primary mb-3">Nutrition</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Persona Nutrition</h2>
      <p className="text-muted-foreground mt-4 leading-relaxed">Personalized daily vitamin and supplement packs based on a health assessment, with nutritionist guidance and monthly delivery.</p>
      <a href="https://www.tzca1z1u.com/2LRLN26/26B6MK/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Persona Nutrition →</a>
    </section>
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <img src={sirWellnessLogo.url} alt="Sir Wellness logo" width={240} height={80} loading="lazy" className="h-20 w-60 max-w-full object-contain object-left mb-6" />
      <div className="eyebrow text-primary mb-3">Men’s Telehealth</div>
      <h2 className="font-serif-luxe text-3xl font-semibold">Sir Wellness</h2>
      <p className="text-muted-foreground mt-4 leading-relaxed">Online men’s wellness care with licensed clinician review, prescription peptides and GLP-1 weight-management options, and medication delivery when approved.</p>
      <a href="https://go.owc.to/2LRLN26/XCQZJ/" target="_blank" rel="noopener noreferrer sponsored" className="inline-flex mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground">Visit Sir Wellness →</a>
    </section>
    </div>
    <p className="text-sm text-muted-foreground mt-6 max-w-2xl leading-relaxed">Always consult a qualified healthcare professional for medical advice and treatment decisions. Confirm discount eligibility and terms with the provider.</p>
  </div>;
}
