import { queryOptions } from '@tanstack/react-query';
import { listCatalog, compareCatalog } from './catalog.functions';
export const catalogQueryOptions=(table,page=0,q='')=>queryOptions({queryKey:['catalog',table,page,q],queryFn:()=>listCatalog({data:{table,page,q}}),staleTime:30000});
export const comparisonQueryOptions=(page=0,q='',form='all',exact=false)=>queryOptions({queryKey:['comparison',page,q,form,exact],queryFn:()=>compareCatalog({data:{page,q,form,exact}}),staleTime:30000});
export function SampleNotice({items}){return items?.some(i=>i.is_sample)?<div className="sample-notice" role="note">Sample catalog from the original GitHub website. Prices, ratings, and vendor claims are examples—not current verified listings. Existing live data has not been imported.</div>:null;}
export function CatalogPagination({page,total,pageSize=24,onPage}){return <div className="catalog-pagination"><button disabled={page<=0} onClick={()=>onPage(page-1)}>Previous page</button><span>Page {page+1} · {total} entries</span><button disabled={(page+1)*pageSize>=total} onClick={()=>onPage(page+1)}>Next page</button></div>;}
