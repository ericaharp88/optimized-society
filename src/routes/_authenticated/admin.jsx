import {AdminPrices} from '@/components/admin-prices';
import { useEffect, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead, CatalogError, CatalogNotFound } from "@/components/site";
import { adminAccess } from "@/lib/catalog.functions";
import { useCatalogApi, useCatalogItems, catalogQueryOptions, CatalogPagination } from "@/lib/catalog-query";
import { useSuspenseQuery } from "@tanstack/react-query";


import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { RefreshCw, Trash2, RotateCw } from "lucide-react";

const blankVendor = { name: "", slug: "", description: "", affiliate_url: "", logo_url: "", rating: 4.5, tags: [], featured: false };
const blankResource = { title: "", category: "Guide", summary: "", url: "", content: "" };
const blankPeptide = { name: "", slug: "", description: "", typical_dose_mcg: 0, category: "" };
const blankPrice = { peptide_id: "", vendor_id: "", size_mg: 5, price_usd: 0, product_url: "", scrape_selector: "" };

function Admin() {
  const state=Route.useSearch();const navigate=Route.useNavigate();
  const {data:catalog}=useSuspenseQuery(catalogQueryOptions(state.tab,state.page));

  return (
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
      <div className="border-b border-[#0A0A0A] pb-4 mb-8">
        <div className="eyebrow text-[#B87A6A] mb-2">Control Room</div>
        <h1 className="text-4xl lg:text-6xl font-black tracking-tighter">Admin Dashboard</h1>
      </div>
      <Tabs value={state.tab} onValueChange={tab=>navigate({search:prev=>({...prev,tab,page:0})})}>
        <TabsList className="rounded-none bg-white border border-[#0A0A0A] p-0 h-auto">
          {["vendors", "peptides", "prices", "resources"].map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              data-testid={`tab-${t}`}
              className="rounded-none border-r border-[#0A0A0A] last:border-r-0 px-6 py-3 data-[state=active]:bg-[#0A0A0A] data-[state=active]:text-white font-mono uppercase tracking-widest text-xs"
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="vendors" className="mt-8"><VendorsPanel /></TabsContent>
        <TabsContent value="peptides" className="mt-8"><PeptidesPanel /></TabsContent>
        <TabsContent value="prices" className="mt-8"><PricesPanel /></TabsContent>
        <TabsContent value="resources" className="mt-8"><ResourcesPanel /></TabsContent>
      </Tabs>
      <CatalogPagination page={state.page} total={catalog.total} onPage={page=>navigate({search:prev=>({...prev,page})})}/>
    </div>
  );
}

function fmtErr(d) {
  if (!d) return "Unable to save. Check the fields and your administrator access.";
  if (typeof d === "string") return d;
  if (Array.isArray(d)) return d.map((e) => e?.msg || JSON.stringify(e)).join(" ");
  return String(d);
}

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-center justify-between border-b border-[#0A0A0A] pb-3 mb-6">
      <h2 className="text-xl font-bold uppercase font-mono tracking-widest">{title}</h2>
      {action}
    </div>
  );
}

/* ----------------- VENDORS ----------------- */
function VendorsPanel() {
  const api=useCatalogApi();const items=useCatalogItems('vendors');
  const [form, setForm] = useState(blankVendor);
  const [tagsStr, setTagsStr] = useState("");

  const load = () => api.reload();


  const save = async () => {
    try {
      const payload = { ...form, tags: tagsStr.split(",").map((s) => s.trim()).filter(Boolean), rating: Number(form.rating) };
      await api.post("/vendors", payload);
      toast.success("Vendor added");
      setForm(blankVendor); setTagsStr("");
      load();
    } catch (e) { toast.error(fmtErr(e.response?.data?.detail || e.message)); }
  };
  const del = async (id) => {
    if (!confirm("Delete this vendor and its prices?")) return;
    await api.delete(`/vendors/${id}`);
    toast.success("Deleted");
    load();
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 border border-[#0A0A0A] p-6">
        <SectionHeader title="New vendor" />
        <div className="space-y-4">
          <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v, slug: v.toLowerCase().replace(/[^a-z0-9]+/g, "-") })} testId="v-name" />
          <Field label="Slug" value={form.slug} onChange={(v) => setForm({ ...form, slug: v })} testId="v-slug" />
          <Field label="Affiliate URL" value={form.affiliate_url} onChange={(v) => setForm({ ...form, affiliate_url: v })} testId="v-url" />
          <Field label="Logo URL" value={form.logo_url} onChange={(v) => setForm({ ...form, logo_url: v })} />
          <div>
            <Label className="eyebrow text-[#5C5C5C]">Description</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded-none border-[#0A0A0A] mt-2 font-mono text-sm" data-testid="v-desc" />
          </div>
          <Field label="Tags (comma-sep)" value={tagsStr} onChange={setTagsStr} />
          <Field label="Rating (0-5)" type="number" value={form.rating} onChange={(v) => setForm({ ...form, rating: v })} />
          <div className="flex items-center justify-between border border-[#E5E5E5] p-3">
            <Label className="eyebrow">Featured</Label>
            <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
          </div>
          <Button onClick={save} data-testid="v-save" className="w-full rounded-none bg-[#B87A6A] text-white hover:bg-[#0A0A0A] h-11 font-mono uppercase tracking-widest text-xs">Add vendor</Button>
        </div>
      </div>
      <div className="lg:col-span-7">
        <SectionHeader title={`Vendors (${items.length})`} />
        <div className="border border-[#E5E5E5]">
          {items.map((v) => (
            <div key={v.id} className="border-b border-[#E5E5E5] p-4 flex items-start justify-between gap-4">
              <div>
                <div className="font-bold">{v.name} {v.featured && <span className="ml-2 text-xs font-mono text-[#B87A6A]">★</span>}</div>
                <div className="text-xs font-mono text-[#5C5C5C]">{v.slug}</div>
                <div className="text-xs mt-1 truncate max-w-[420px]">{v.affiliate_url}</div>
              </div>
              <Button aria-label="Delete entry" variant="ghost" size="icon" onClick={() => del(v.id)} className="rounded-none hover:bg-[#E60000] hover:text-white" data-testid={`v-del-${v.slug}`}><Trash2 size={16} /></Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------- PEPTIDES ----------------- */
function PeptidesPanel() {
  const api=useCatalogApi();const items=useCatalogItems('peptides');
  const [form, setForm] = useState(blankPeptide);
  const load = () => api.reload();


  const save = async () => {
    try {
      await api.post("/peptides", { ...form, typical_dose_mcg: Number(form.typical_dose_mcg) });
      toast.success("Peptide added"); setForm(blankPeptide); load();
    } catch (e) { toast.error(fmtErr(e.response?.data?.detail || e.message)); }
  };
  const del = async (id) => { if (!confirm("Delete peptide & its prices?")) return; await api.delete(`/peptides/${id}`); load(); toast.success("Deleted"); };

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 border border-[#0A0A0A] p-6">
        <SectionHeader title="New peptide" />
        <div className="space-y-4">
          <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v, slug: v.toLowerCase().replace(/[^a-z0-9]+/g, "-") })} testId="p-name" />
          <Field label="Slug" value={form.slug} onChange={(v) => setForm({ ...form, slug: v })} />
          <Field label="Category" value={form.category} onChange={(v) => setForm({ ...form, category: v })} />
          <Field label="Typical dose (mcg)" type="number" value={form.typical_dose_mcg} onChange={(v) => setForm({ ...form, typical_dose_mcg: v })} />
          <div>
            <Label className="eyebrow text-[#5C5C5C]">Description</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded-none border-[#0A0A0A] mt-2 font-mono text-sm" />
          </div>
          <Button onClick={save} data-testid="p-save" className="w-full rounded-none bg-[#B87A6A] text-white hover:bg-[#0A0A0A] h-11 font-mono uppercase tracking-widest text-xs">Add peptide</Button>
        </div>
      </div>
      <div className="lg:col-span-7">
        <SectionHeader title={`Peptides (${items.length})`} />
        <div className="border border-[#E5E5E5]">
          {items.map((p) => (
            <div key={p.id} className="border-b border-[#E5E5E5] p-4 flex items-start justify-between gap-4">
              <div>
                <div className="font-bold">{p.name}</div>
                <div className="text-xs font-mono text-[#5C5C5C]">{p.category} · {p.typical_dose_mcg} mcg typical</div>
              </div>
              <Button aria-label="Delete entry" variant="ghost" size="icon" onClick={() => del(p.id)} className="rounded-none hover:bg-[#E60000] hover:text-white"><Trash2 size={16} /></Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------- PRICES ----------------- */
function PricesPanel(){return <AdminPrices/>;}

/* ----------------- RESOURCES ----------------- */
function ResourcesPanel() {
  const api=useCatalogApi();const items=useCatalogItems('resources');
  const [form, setForm] = useState(blankResource);
  const load = () => api.reload();


  const save = async () => {
    try { await api.post("/resources", form); toast.success("Saved"); setForm(blankResource); load(); }
    catch (e) { toast.error(fmtErr(e.response?.data?.detail || e.message)); }
  };
  const del = async (id) => { await api.delete(`/resources/${id}`); load(); };

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 border border-[#0A0A0A] p-6">
        <SectionHeader title="New resource" />
        <div className="space-y-4">
          <Field label="Title" value={form.title} onChange={(v) => setForm({ ...form, title: v })} testId="r-title" />
          <div>
            <Label className="eyebrow text-[#5C5C5C]">Category</Label>
            <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
              <SelectTrigger className="rounded-none border-[#0A0A0A] mt-2 font-mono"><SelectValue /></SelectTrigger>
              <SelectContent className="rounded-none">
                {["Guide", "Research", "Reference", "News"].map((c) => <SelectItem key={c} value={c} className="rounded-none font-mono text-sm">{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <Field label="Summary" value={form.summary} onChange={(v) => setForm({ ...form, summary: v })} />
          <Field label="External URL (optional)" value={form.url} onChange={(v) => setForm({ ...form, url: v })} />
          <div>
            <Label className="eyebrow text-[#5C5C5C]">Content (if internal)</Label>
            <Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={5} className="rounded-none border-[#0A0A0A] mt-2 font-mono text-sm" />
          </div>
          <Button onClick={save} data-testid="r-save" className="w-full rounded-none bg-[#B87A6A] text-white hover:bg-[#0A0A0A] h-11 font-mono uppercase tracking-widest text-xs">Add resource</Button>
        </div>
      </div>
      <div className="lg:col-span-7">
        <SectionHeader title={`Resources (${items.length})`} />
        <div className="border border-[#E5E5E5]">
          {items.map((r) => (
            <div key={r.id} className="border-b border-[#E5E5E5] p-4 flex items-start justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#B87A6A]">{r.category}</div>
                <div className="font-bold">{r.title}</div>
                <div className="text-xs text-[#5C5C5C]">{r.summary}</div>
              </div>
              <Button aria-label="Delete entry" variant="ghost" size="icon" onClick={() => del(r.id)} className="rounded-none hover:bg-[#E60000] hover:text-white"><Trash2 size={16} /></Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", testId }) {
  return (
    <div>
      <Label htmlFor={testId || label} className="eyebrow text-[#5C5C5C]">{label}</Label>
      <Input
        id={testId || label} type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testId}
        className="rounded-none border-[#0A0A0A] mt-2 font-mono text-sm h-11"
      />
    </div>
  );
}

export const Route=createFileRoute('/_authenticated/admin')({staticData: { sitemap: false },ssr:false,validateSearch:s=>({tab:['vendors','peptides','prices','resources'].includes(s.tab)?s.tab:'vendors',page:Math.max(0,Math.floor(Number(s.page)||0))}),loaderDeps:({search})=>({tab:search.tab,page:search.page}),loader:async({context,deps})=>{let result;try{result=await adminAccess();}catch(error){if(String(error).includes('Unauthorized'))throw redirect({to:'/auth'});throw error;}if(!result.admin)throw redirect({to:'/unauthorized'});await context.queryClient.ensureQueryData(catalogQueryOptions(deps.tab,deps.page));},head:()=>pageHead('Admin Dashboard','Manage the Optimized Society catalog.'),component:Admin,errorComponent:CatalogError,notFoundComponent:CatalogNotFound});
