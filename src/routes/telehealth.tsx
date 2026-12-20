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
    <section className="rounded-2xl border border-border bg-card p-8 lg:p-10">
      <h2 className="font-serif-luxe text-3xl font-semibold">Provider links coming soon</h2>
      <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">Erica’s selected telehealth provider links will be available here soon.</p>
      <p className="text-sm text-muted-foreground mt-4 max-w-2xl leading-relaxed">Always consult a qualified healthcare professional for medical advice and treatment decisions.</p>
    </section>
  </div>;
}
