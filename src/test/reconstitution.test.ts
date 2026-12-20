import { describe,it,expect } from 'vitest';
import { calculateReconstitution } from '@/lib/reconstitution';
describe('Original Pepgirl reconstitution math',()=>{
 const values={peptideMg:5,waterMl:2,dose:250,unit:'mcg' as const,perWeek:7};
 it('maps 5 mg, 2 mL and 250 mcg to 10 U-100 units',()=>{const r=calculateReconstitution(values);expect(r.drawUnits).toBe(10);expect(r.concentration).toBe(2500);expect(r.dosesPerVial).toBe(20);});
 it('converts mg to mcg without changing volume',()=>expect(calculateReconstitution({...values,dose:.25,unit:'mg'}).drawUnits).toBe(10));
 it('uses weekly frequency to compute supply',()=>expect(calculateReconstitution({...values,perWeek:1}).weeks).toBe(20));
 it('rejects zero or negative inputs',()=>{expect(calculateReconstitution({...values,waterMl:0}).error).toBeTruthy();expect(calculateReconstitution({...values,dose:-1}).drawUnits).toBe(0);});
 it('rejects water exceeding selected vial volume',()=>expect(calculateReconstitution({...values,vialMl:1}).error).toContain('vial capacity'));
 it('warns when calculated volume exceeds 100 units',()=>expect(calculateReconstitution({...values,dose:3000}).error).toContain('full U-100 syringe'));
});
