import { queryOptions } from '@tanstack/react-query';
import { listCatalog } from './catalog.functions';
import type { Database } from '@/integrations/supabase/types';

type Vendor = Database['public']['Tables']['optimized_vendors']['Row'];

export const skincareQueryOptions = () => queryOptions({
  queryKey: ['catalog', 'skincare'],
  staleTime: 30000,
  queryFn: async () => {
    const vendors: Vendor[] = [];
    let fetched = 0;
    for (let page = 0; ; page++) {
      const result = await listCatalog({ data: { table: 'vendors', page, q: '' } });
      for (const item of result.items) {
        if ('affiliate_url' in item) vendors.push(item);
      }
      fetched += result.items.length;
      if (!result.items.length || fetched >= result.total) break;
    }
    return vendors.filter(vendor => vendor.tags.some(tag => tag.toLowerCase().includes('skin')));
  },
});