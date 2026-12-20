import {describe,it,expect} from 'vitest';
import {calculateTdee,calculateTdeeImperial} from '@/lib/wellness-math';
describe('Adult TDEE estimate',()=>{it('uses Mifflin–St Jeor and selected activity',()=>expect(calculateTdee(70,170,30,'female',1.2)).toEqual({bmr:1452,tdee:1742}));it('rejects children and invalid measurements',()=>{expect(calculateTdee(70,170,15,'female',1.2)).toBeNull();expect(calculateTdee(-1,170,30,'male',1.2)).toBeNull();});});

describe('Imperial TDEE inputs',()=>{
 it('converts pounds and feet/inches without rounding measurements',()=>{
  expect(calculateTdeeImperial(150,5,7,30,'female',1.2)).toEqual({bmr:1433,tdee:1720});
  expect(calculateTdeeImperial(150,5,0,30,'female',1.2)).toEqual({bmr:1322,tdee:1586});
 });
 it('rejects invalid height parts',()=>{
  for(const [feet,inches] of [[5,12],[5,-1],[5.5,0],[0,0],[NaN,7]])expect(calculateTdeeImperial(150,feet!,inches!,30,'female',1.2)).toBeNull();
 });
});
