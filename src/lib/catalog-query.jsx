import { queryOptions, useSuspenseQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useSearch } from '@tanstack/react-router';
import { listCatalog, compareCatalog, writeCatalog, deleteCatalog, refreshPrice } from './catalog.functions';
export const catalogQueryOptions=(table,page=0,q='')=>queryOptions({queryKey:['catalog',table,page,q],queryFn:()=>listCatalog({data:{table,page,q}}),staleTime:30000});
export const comparisonQueryOptions=(page=0,q='',form='all',exact=false)=>queryOptions({queryKey:['comparison',page,q,form,exact],queryFn:()=>compareCatalog({data:{page,q,form,exact}}),staleTime:30000});
export function useCatalogItems(table){const search=useSearch({from:'/_authenticated/admin'});const {data}=useSuspenseQuery(catalogQueryOptions(table,search.page??0));return data.items;}
export function useCatalogApi(){
 const queryClient=useQueryClient();const write=useServerFn(writeCatalog);const remove=useServerFn(deleteCatalog);const refresh=useServerFn(refreshPrice);
 const reload=async()=>{await queryClient.invalidateQueries({queryKey:['catalog']});await queryClient.invalidateQueries({queryKey:['comparison']});};
 const writing=useMutation({mutationFn:write,onSuccess:reload});const deleting=useMutation({mutationFn:remove,onSuccess:reload});const refreshing=useMutation({mutationFn:refresh,onSuccess:reload});
 async function get(path){const table=path.replace('/','');const data=await queryClient.fetchQuery(catalogQueryOptions(table));return {data:data.items};}
 async function post(path,payload){
  if(path==='/prices/scrape-all'){
   const counts={ok:0,skipped:0,errors:0};let page=0;
   while(true){const result=await listCatalog({data:{table:'prices',page}});for(const item of result.items){if(!item.product_url||!item.scrape_selector){counts.skipped++;continue;}try{await refreshing.mutateAsync({data:{id:item.id}});counts.ok++;}catch{counts.errors++;}}
    if((page+1)*24>=result.total)break;page++;
   }return {data:counts};
  }
  const scrape=path.match(/^\/prices\/([^/]+)\/scrape$/);if(scrape)return {data:await refreshing.mutateAsync({data:{id:scrape[1]}})};
  return {data:await writing.mutateAsync({data:{table:path.slice(1),operation:payload.id?'update':'create',...(payload.id?{id:payload.id}:{}),payload}})};
 }
 return {get,post,reload,delete:async(path)=>{const [,table,id]=path.split('/');return {data:await deleting.mutateAsync({data:{table,id}})};}};
}
export function SampleNotice({items}){return items?.some(i=>i.is_sample)?<div className="sample-notice" role="note">Sample catalog from the original GitHub website. Prices, ratings, and vendor claims are examples—not current verified listings. Existing live data has not been imported.</div>:null;}
export function CatalogPagination({page,total,pageSize=24,onPage}){return <div className="catalog-pagination"><button disabled={page<=0} onClick={()=>onPage(page-1)}>Previous page</button><span>Page {page+1} · {total} entries</span><button disabled={(page+1)*pageSize>=total} onClick={()=>onPage(page+1)}>Next page</button></div>;}
