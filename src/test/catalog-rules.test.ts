import {describe,it,expect} from 'vitest';
import {assertCatalogAdmin,lowestUnitPrice} from '@/lib/catalog-rules';
describe('Catalog rules',()=>{
 it('only accepts the server-confirmed boolean administrator role',()=>{expect(()=>assertCatalogAdmin(true)).not.toThrow();for(const value of [false,null,'admin',1])expect(()=>assertCatalogAdmin(value)).toThrow('Administrator access');expect(()=>assertCatalogAdmin(true,new Error('Role lookup failed'))).toThrow();});
 it('highlights lowest per-mg cost, not lowest sticker price',()=>expect(lowestUnitPrice([{price_usd:40,size_mg:5},{price_usd:60,size_mg:10}])).toBe(6));
 it('does not compare missing or invalid price entries',()=>expect(lowestUnitPrice([null,{price_usd:0,size_mg:5},{price_usd:10,size_mg:0}])).toBeNull());
});
