import {z} from 'zod';
import {WellnessCalculator} from '@/components/wellness-calculators';
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/site";
import { calculateReconstitution } from "@/lib/reconstitution";
export const Route=createFileRoute("/calculator")({staticData: { sitemap: true },head:()=>pageHead("Calculator","Research-only peptide concentration and U-100 volume calculator."),validateSearch:z.object({tab:z.string().optional()}),component:Calculator});

function Calculator() {
  const state=Route.useSearch();const search={tab:['reconstitute','tdee','bmi'].includes(state.tab)?state.tab:'reconstitute'};const navigate=Route.useNavigate();
  const [peptideMg, setPeptideMg] = useState("");
  const [bacWaterMl, setBacWaterMl] = useState("");
  const [vialSize, setVialSize] = useState(null);
  const [doseValue, setDoseValue] = useState("");
  const [doseUnit, setDoseUnit] = useState("mg"); // mg | mcg
  const [frequency, setFrequency] = useState({ label: "Daily", perWeek: 7, sub: "1x/day" });
  const syringeUnits = 100; // U-100 standard

  const result=calculateReconstitution({peptideMg:Number(peptideMg),waterMl:Number(bacWaterMl),dose:Number(doseValue),unit:doseUnit,perWeek:frequency.perWeek,vialMl:vialSize});
  const showError=peptideMg!==''&&bacWaterMl!==''&&doseValue!=='';

  const validResult = showError && !result.error;
  const fmt = (n, d = 2) => (n !== "" && n !== null && Number.isFinite(Number(n)) ? Number(n).toFixed(d) : "—");
  const output = (n, d = 2) => validResult ? fmt(n, d) : "—";

  const tabs = ["Reconstitute"];
  const vialPills = [2, 3, 5, 10];
  const freqOptions = [
    { label: "Daily",   perWeek: 7,   sub: "1x/day" },
    { label: "Twice",   perWeek: 2,   sub: "2x/week" },
    { label: "3×/wk",   perWeek: 3,   sub: "3x/week" },
    { label: "Weekly",  perWeek: 1,   sub: "1x/week" },
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Title card */}
      <div className="bg-card rounded-[28px] shadow-brand border border-border p-5 sm:p-8 lg:p-12">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tight font-serif-glam">
          Calculator
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Research use only—not dosing advice or instructions for human use. Calculates concentration and measurement volume.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">{[['reconstitute','Reconstitution'],['tdee','TDEE'],['bmi','BMI']].map(([value,label])=><button key={value} onClick={()=>navigate({search:{tab:value}})} aria-pressed={search.tab===value} className={`rounded-full px-5 py-2 text-xs font-semibold border ${search.tab===value?'bg-primary text-primary-foreground border-primary':'bg-secondary border-border'}`} data-testid={`calc-tab-${value}`}>{label}</button>)}</div>
        {search.tab!=='reconstitute'?<WellnessCalculator key={search.tab} kind={search.tab}/>:<>
        {/* Step 1 */}
        <Step n="1" title="What's in your vial?">
          <div className="grid sm:grid-cols-2 gap-6">
            <PillInput
              label="Peptide amount"
              suffix="mg"
              value={peptideMg}
              onChange={setPeptideMg}
              testId="calc-peptide-mg"
            />
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Vial size (volume)
              </label>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {vialPills.map((ml) => (
                  <button
                    key={ml}
                    onClick={() => setVialSize(ml)}
                    data-testid={`vial-${ml}`}
                    className={`py-3 rounded-full border text-sm font-semibold transition ${
                      Number(vialSize) === ml
                        ? "bg-primary text-primary-foreground border-primary shadow-brand"
                        : "bg-card border-border text-foreground hover:border-primary"
                    }`}
                  >
                    {ml} mL
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Step>

        {/* Step 2 */}
        <Step n="2" title="How much diluent?">
          <PillInput
            label="BAC water to add"
            suffix="mL"
            value={bacWaterMl}
            onChange={setBacWaterMl}
            testId="calc-bac-ml"
          />
        </Step>

        {/* Step 3 */}
        <Step n="3" title="What's your dose per injection?">
          <div className="relative">
            <label htmlFor="research-dose" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Your dose
            </label>
            <div className="mt-3 flex items-center gap-3 border border-border rounded-full pl-6 pr-2 py-1.5 focus-within:border-primary">
              <input
                type="number"
                min={0}
                step="any"
                value={doseValue}
                onChange={(e) => setDoseValue(e.target.value)}
                id="research-dose" data-testid="calc-dose-value"
                className="min-w-0 w-full flex-1 outline-none bg-transparent text-2xl font-bold font-mono py-2"
              />
              <div className="flex gap-1 bg-secondary rounded-full p-1">
                {["mg", "mcg"].map((u) => (
                  <button
                    key={u}
                    onClick={() => setDoseUnit(u)}
                    data-testid={`unit-${u}`}
                    aria-pressed={doseUnit === u}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase transition ${
                      doseUnit === u
                        ? "bg-primary text-primary-foreground shadow"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Step>

        {/* Step 4 */}
        <Step n="4" title="How often will you inject?">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {freqOptions.map((f) => {
              const active = frequency.label === f.label;
              return (
                <button
                  key={f.label}
                  onClick={() => setFrequency(f)}
                  data-testid={`freq-${f.label.toLowerCase()}`}
                  className={`py-4 rounded-2xl border text-center transition ${
                    active
                      ? "bg-primary text-primary-foreground border-primary shadow-brand"
                      : "bg-card border-border hover:border-primary"
                  }`}
                >
                  <div className="text-base font-bold">{f.label}</div>
                  <div className={`text-[10px] uppercase tracking-wider mt-1 ${active ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {f.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </Step>

        {/* ── YOUR RECIPE ── */}
        <div className="mt-12 pt-10 border-t border-border">
          <h2 className="text-2xl font-bold font-serif-glam italic text-primary">Your Recipe</h2>
          {!showError && <p role="status" className="mt-3 text-sm text-muted-foreground">Enter peptide amount, water volume, and research amount to see your calculation.</p>}

          <div className="mt-6 space-y-4">
            <RecipeStep n="1">
              Add <strong className="text-primary font-mono">{fmt(bacWaterMl, 1)} mL</strong> of BAC water
              to your <strong className="font-mono">{fmt(peptideMg, 1)} mg</strong> vial.
            </RecipeStep>
            <RecipeStep n="2">
              Draw <strong className="text-primary font-mono text-xl" data-testid="calc-draw-units">{output(result.drawUnits, 1)} units</strong>
              {" "}({output(result.doseMl, 3)} mL) on a U-100 insulin syringe per injection.
            </RecipeStep>
            <RecipeStep n="3">
              Research amount <strong className="font-mono">{doseValue} {doseUnit}</strong> · {frequency.label.toLowerCase()} ({frequency.sub}).
            </RecipeStep>
          </div>

          {/* Syringe visual */}
          <div className="mt-8 bg-foreground rounded-3xl p-6">
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-3">Visual draw</div>
            <SyringeVisual draw={validResult ? result.drawUnits : 0} capacity={syringeUnits} />
          </div>

          {/* Vial supply */}
          <div className="mt-6 grid grid-cols-3 gap-3 calc-supply">
            <SupplyStat value={output(result.weeks, 1)} label="weeks of doses" testId="calc-weeks" />
            <SupplyStat value={output(result.dosesPerVial, 0)} label="total doses" testId="calc-doses" />
            <SupplyStat value={`${output(result.concentration, 0)}`} label="mcg / mL" testId="calc-conc" />
          </div>

          {showError && result.error && (
            <div className="mt-6 bg-accent border-2 border-primary rounded-2xl p-4 text-sm text-primary font-semibold" role="alert" data-testid="calc-error">
              ⚠ {result.error}
            </div>
          )}

          <p className="mt-8 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground text-center">
            Always verify with vendor COA · Research use only
          </p>
        </div>
        </>}
      </div>
    </div>
  );
}

/* ───── helpers ───── */

function Step({ n, title, children }) {
  return (
    <div className="mt-10">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shadow-brand">
          {n}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <div className="pl-12 calc-step-content">{children}</div>
    </div>
  );
}

function PillInput({ label, suffix, value, onChange, testId }) {
  return (
    <div>
      <label htmlFor={testId} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <div className="mt-3 flex items-center border border-border rounded-full pl-6 pr-6 py-1.5 focus-within:border-primary focus-within:shadow-brand transition">
        <input
          type="number"
          min={0}
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          id={testId} data-testid={testId}
          className="min-w-0 flex-1 outline-none bg-transparent text-2xl font-bold font-mono py-2 w-full"
        />
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-2">
          {suffix}
        </span>
      </div>
    </div>
  );
}

function RecipeStep({ n, children }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-9 h-9 rounded-full bg-linear-to-br from-primary-soft to-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-brand">
        {n}
      </div>
      <div className="flex-1 bg-secondary rounded-2xl px-5 py-3 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}

function SupplyStat({ value, label, testId }) {
  return (
    <div className="bg-secondary rounded-2xl p-4 text-center border border-border">
      <div className="text-2xl font-black font-mono text-foreground" data-testid={testId}>{value}</div>
      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function SyringeVisual({ draw, capacity }) {
  const cap = Math.max(capacity || 100, 1);
  const fillPct = Math.min(Math.max((draw || 0) / cap, 0), 1);
  const barrelX = 70, barrelW = 340, barrelY = 40, barrelH = 36;
  const fillW = barrelW * fillPct;
  const segCount = 10;

  return (
    <div data-testid="syringe-visual">
      <svg viewBox="0 0 500 110" className="w-full h-auto">
        <defs>
          <linearGradient id="pinkfill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--primary-soft)" />
          </linearGradient>
        </defs>
        {/* plunger handle */}
        <rect x="2" y="38" width="20" height="40" rx="3" fill="var(--primary-foreground)" />
        <rect x="22" y="48" width="8" height="20" fill="var(--primary-foreground)" />
        <rect x="30" y="54" width={40} height="8" fill="var(--muted-foreground)" />
        {/* stopper */}
        <rect x={barrelX + fillW - 8} y={barrelY - 2} width="8" height={barrelH + 4} fill="var(--primary)" />
        {/* fill */}
        <rect x={barrelX} y={barrelY} width={fillW} height={barrelH} fill="url(#pinkfill)" />
        {/* barrel */}
        <rect x={barrelX} y={barrelY} width={barrelW} height={barrelH} fill="none" stroke="var(--primary-foreground)" strokeWidth="2" rx="4" />
        {/* ticks */}
        {Array.from({ length: segCount + 1 }).map((_, i) => {
          const x = barrelX + (barrelW / segCount) * i;
          const isMajor = i % 2 === 0;
          return (
            <g key={i}>
              <line x1={x} y1={barrelY - 6} x2={x} y2={barrelY} stroke="var(--primary-foreground)" strokeWidth={isMajor ? 1.5 : 1} />
              {isMajor && (
                <text x={x} y={barrelY - 10} fill="var(--accent)" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace">
                  {Math.round((cap / segCount) * i)}
                </text>
              )}
            </g>
          );
        })}
        {/* needle hub */}
        <rect x={barrelX + barrelW} y={barrelY + 8} width="14" height={barrelH - 16} fill="var(--primary-foreground)" />
        <line x1={barrelX + barrelW + 14} y1={barrelY + barrelH / 2} x2={barrelX + barrelW + 80} y2={barrelY + barrelH / 2} stroke="var(--primary-foreground)" strokeWidth="2" />
        {fillW > 40 && (
          <text x={barrelX + fillW / 2} y={barrelY + barrelH / 2 + 4} fill="var(--primary-foreground)" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700" textAnchor="middle">
            {(draw || 0).toFixed(1)} u
          </text>
        )}
      </svg>
    </div>
  );
}
