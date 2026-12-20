import {describe,it,expect} from 'vitest';
import {calculateTdee} from '@/lib/wellness-math';
describe('Adult TDEE estimate',()=>{it('uses Mifflin–St Jeor and selected activity',()=>expect(calculateTdee(70,170,30,'female',1.2)).toEqual({bmr:1452,tdee:1742}));it('rejects children and invalid measurements',()=>{expect(calculateTdee(70,170,15,'female',1.2)).toBeNull();expect(calculateTdee(-1,170,30,'male',1.2)).toBeNull();});});
