import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { publicCatalogClient } from './catalog.server';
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
export const subscribeNewsletter=createServerFn({method:'POST'}).inputValidator(z.object({email:z.email().max(254),consent:z.literal(true)})).handler(async({data})=>{const result=await publicCatalogClient().from('newsletter_subscribers').insert({email:data.email.toLowerCase(),consented:true});if(result.error&&result.error.code!=='23505')throw new Error('Unable to subscribe right now. Please try again.');return {ok:true};});

