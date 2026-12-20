import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { parseHTML } from 'linkedom';

export function publicCatalogClient() {
 const url=process.env['SUPABASE_URL']; const key=process.env['SUPABASE_PUBLISHABLE_KEY'];
 if(!url||!key)throw new Error('Catalog connection is unavailable.');
 return createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{
  const headers=new Headers(init?.headers);if(key.startsWith('sb_')&&headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});
 }}});
}
const scrapeHosts=new Set(["reseq.io", "aurowellness.com", "celmade.com", "peptidetech.co", "scantifix.com", "solasscience.shop", "glowaminos.com", "modifiedaminos.shop", "routineskin.com", "aminowellusa.com", "felixchem.is", "ironwithin.io", "vectorresearch.io", "www.reseq.io", "www.aurowellness.com", "www.celmade.com", "www.peptidetech.co", "www.scantifix.com", "www.solasscience.shop", "www.glowaminos.com", "www.modifiedaminos.shop", "www.routineskin.com", "www.aminowellusa.com", "www.felixchem.is", "www.ironwithin.io", "www.vectorresearch.io"]);
export function validateScrapeUrl(value:string):URL {
 const url=new URL(value);
 if(url.protocol!=='https:'||url.username||url.password||url.port||!scrapeHosts.has(url.hostname))throw new Error('Price refresh supports the supported Optimized Society vendor websites over HTTPS only.');
 return url;
}
export async function extractVendorPrice(value:string,selector:string):Promise<number> {
 let url=validateScrapeUrl(value);
 for(let attempt=0;attempt<4;attempt++){
  const response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(12000),headers:{'User-Agent':'Optimized Society research price comparison'}});
  if(response.status>=300&&response.status<400){const next=response.headers.get('location');if(!next)throw new Error('Vendor redirect has no destination.');url=validateScrapeUrl(new URL(next,url).href);continue;}
  if(!response.ok)throw new Error(`Vendor request failed (${response.status}).`);
  const declared=Number(response.headers.get('content-length'));if(declared>2_000_000)throw new Error('Vendor page is too large.');
  const reader=response.body?.getReader();if(!reader)throw new Error('Vendor page is empty.');
  const decoder=new TextDecoder();let html='';let bytes=0;
  while(true){const chunk=await reader.read();if(chunk.done)break;bytes+=chunk.value.byteLength;if(bytes>2_000_000){await reader.cancel();throw new Error('Vendor page is too large.');}html+=decoder.decode(chunk.value,{stream:true});}
  html+=decoder.decode();const text=parseHTML(html).document.querySelector(selector)?.textContent?.trim();
  const match=text?.replaceAll(',','').match(/\d{1,5}(?:\.\d{1,2})?/);const price=match?Number(match[0]):NaN;
  if(!Number.isFinite(price)||price<=0)throw new Error('The selected element did not contain a valid price.');
  return price;
 }
 throw new Error('Too many vendor redirects.');
}
