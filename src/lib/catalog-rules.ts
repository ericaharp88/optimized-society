export function assertCatalogAdmin(value:unknown,error?:unknown){if(error||value!==true)throw new Error('Administrator access is required.');}
export function lowestUnitPrice(entries:ReadonlyArray<{price_usd:number;size_mg:number}|null>):number|null{
 const values=entries.filter((p):p is {price_usd:number;size_mg:number}=>p!==null&&Number.isFinite(p.price_usd)&&Number.isFinite(p.size_mg)&&p.price_usd>0&&p.size_mg>0).map(p=>p.price_usd/p.size_mg);
 return values.length?Math.min(...values):null;
}
