import { describe, expect, it } from 'vitest';
import { calculateBmi } from '@/lib/calculators';
describe('educational BMI calculator',()=>{
 it('calculates metric BMI rounded to one decimal',()=>{expect(calculateBmi(70,170)).toBe(24.2)});
 it('rejects nonpositive or invalid measurements',()=>{expect(calculateBmi(70,0)).toBeNull();expect(calculateBmi(-1,170)).toBeNull();expect(calculateBmi(NaN,170)).toBeNull();expect(calculateBmi(70,Infinity)).toBeNull()});
});
