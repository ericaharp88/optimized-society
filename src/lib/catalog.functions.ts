import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { assertCatalogAdmin } from './catalog-rules';
import { publicCatalogClient, extractVendorPrice } from './catalog.server';
const catalogTables={vendors:'optimized_vendors',peptides:'optimized_peptides',prices:'optimized_prices',resources:'optimized_resources'} as const;
const tableSchema=z.enum(['vendors','peptides','prices','resources']);
const pageSchema=z.number().int().min(0).max(10000).default(0);
export const listCatalog=createServerFn({method:'GET'}).inputValidator(z.object({table:tableSchema,page:pageSchema,q:z.string().max(100).default('')})).handler(async({data})=>{
 const client=publicCatalogClient();let query=client.from(catalogTables[data.table]).select('*',{count:'exact'});
 if(data.q&&data.table==='peptides')query=query.ilike('name','%'+data.q+'%');
 if(data.table==='vendors')query=query.order('sort_order');
 if(data.table==='peptides')query=query.order('name');
 if(data.table==='resources')query=query.order('sort_order');
 const result=await query.order('id').range(data.page*24,data.page*24+23);
 if(result.error)throw new Error(result.error.message);
 return {items:result.data,total:result.count??0,page:data.page};
});
export const compareCatalog=createServerFn({method:'GET'}).inputValidator(z.object({page:pageSchema,q:z.string().max(100).default(''),form:z.string().max(30).default('all'),exact:z.boolean().default(false)})).handler(async({data})=>{
 const client=publicCatalogClient();const result=await client.rpc('optimized_price_tool',{page_number:data.page,search_text:data.q,form_text:data.form,exact_match:data.exact});
 if(result.error)throw new Error(result.error.message);return result.data;
});
const safeUrl=z.string().max(2000).refine(v=>{if(!v)return true;try{const u=new URL(v);return (u.protocol==='https:'||u.protocol==='http:')&&!u.username&&!u.password;}catch{return false;}},'Use a valid HTTP or HTTPS URL.');
const vendorSchema=z.object({name:z.string().trim().min(1).max(200),slug:z.string().trim().min(1).max(200),description:z.string().max(4000).default(''),affiliate_url:safeUrl.refine(Boolean,'Vendor URL is required.'),logo_url:safeUrl.default(''),rating:z.coerce.number().min(0).max(5).default(0),tags:z.array(z.string().max(100)).max(30).default([]),featured:z.boolean().default(false)});
const peptideSchema=z.object({name:z.string().trim().min(1).max(200),slug:z.string().trim().min(1).max(200),description:z.string().max(4000).default(''),category:z.string().max(100).default(''),typical_dose_mcg:z.coerce.number().nonnegative().default(0)});
const resourceSchema=z.object({title:z.string().trim().min(1).max(300),category:z.string().trim().min(1).max(100),summary:z.string().max(4000).default(''),content:z.string().max(30000).default(''),url:safeUrl.default('')});
const priceSchema=z.object({peptide_id:z.uuid(),vendor_id:z.uuid(),size_mg:z.coerce.number().nonnegative(),price_usd:z.coerce.number().nonnegative(),product_url:safeUrl.default(''),scrape_selector:z.string().max(300).default('')});
const writeSchema=z.discriminatedUnion('table',[
 z.object({table:z.literal('vendors'),operation:z.enum(['create','update']),id:z.uuid().optional(),payload:vendorSchema}),
 z.object({table:z.literal('peptides'),operation:z.enum(['create','update']),id:z.uuid().optional(),payload:peptideSchema}),
 z.object({table:z.literal('resources'),operation:z.enum(['create','update']),id:z.uuid().optional(),payload:resourceSchema}),
 z.object({table:z.literal('prices'),operation:z.enum(['create','update']),id:z.uuid().optional(),payload:priceSchema}),
]);
export const writeCatalog=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(writeSchema).handler(async({data,context})=>{
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});assertCatalogAdmin(role.data,role.error);
 if(data.operation==='update'&&!data.id)throw new Error('Entry ID is required.');
 const result=data.operation==='create'?await context.supabase.from(catalogTables[data.table]).insert({...data.payload,is_sample:false}).select().single():await context.supabase.from(catalogTables[data.table]).update({...data.payload,is_sample:false}).eq('id',data.id!).select().single();
 if(result.error)throw new Error(result.error.message);return result.data;
});
export const deleteCatalog=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({table:tableSchema,id:z.uuid()})).handler(async({data,context})=>{
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});assertCatalogAdmin(role.data,role.error);
 const result=await context.supabase.from(catalogTables[data.table]).delete().eq('id',data.id);if(result.error)throw new Error(result.error.message);return {ok:true};
});
export const refreshPrice=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.uuid()})).handler(async({data,context})=>{
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});assertCatalogAdmin(role.data,role.error);
 const entry=await context.supabase.from('optimized_prices').select('*').eq('id',data.id).single();if(entry.error)throw new Error(entry.error.message);
 if(!entry.data.product_url||!entry.data.scrape_selector)throw new Error('Product URL and price selector are required.');
 try{
  const amount=await extractVendorPrice(entry.data.product_url,entry.data.scrape_selector);const now=new Date().toISOString();
  const result=await context.supabase.from('optimized_prices').update({price_usd:amount,last_scraped:now,updated_at:now,last_status:'ok',is_sample:false}).eq('id',data.id).select().single();if(result.error)throw new Error(result.error.message);return result.data;
 }catch(error){await context.supabase.from('optimized_prices').update({last_scraped:new Date().toISOString(),last_status:'refresh failed'}).eq('id',data.id);throw error;}
});
export const adminAccess=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(role.error)throw new Error(role.error.message);return {admin:role.data===true};
});

export const subscribeNewsletter=createServerFn({method:'POST'}).inputValidator(z.object({email:z.email().max(254),consent:z.literal(true)})).handler(async({data})=>{const result=await publicCatalogClient().from('newsletter_subscribers').insert({email:data.email.toLowerCase(),consented:true});if(result.error&&result.error.code!=='23505')throw new Error('Unable to subscribe right now. Please try again.');return {ok:true};});

export const priceLabels=createServerFn({method:'GET'}).inputValidator(z.object({ids:z.array(z.uuid()).max(48)})).handler(async({data})=>{const client=publicCatalogClient();const result=await client.from('optimized_prices').select('id,optimized_peptides(name),optimized_vendors(name)').in('id',data.ids);if(result.error)throw new Error(result.error.message);return result.data;});
