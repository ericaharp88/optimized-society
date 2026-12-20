import {afterEach,describe,it,expect} from 'vitest';
import {cleanup,render,screen,fireEvent} from '@testing-library/react';
import {WellnessCalculator} from '@/components/wellness-calculators';
afterEach(cleanup);
describe('Wellness calculator results',()=>{
 it('clears an outdated BMI when measurements change',()=>{
  render(<WellnessCalculator kind="bmi"/>);
  fireEvent.change(screen.getByLabelText('Weight (kg)'),{target:{value:'70'}});
  fireEvent.change(screen.getByLabelText('Height (cm)'),{target:{value:'170'}});
  fireEvent.click(screen.getByRole('button',{name:'Calculate BMI'}));
  expect(screen.getByRole('status').textContent).toContain('24.2');
  fireEvent.change(screen.getByLabelText('Weight (kg)'),{target:{value:'80'}});
  expect(screen.queryByRole('status')).toBeNull();
 });
 it('rejects invalid adult TDEE inputs rather than showing an estimate',()=>{
  render(<WellnessCalculator kind="tdee"/>);
  fireEvent.change(screen.getByLabelText('Weight (kg)'),{target:{value:'70'}});
  fireEvent.change(screen.getByLabelText('Height (cm)'),{target:{value:'170'}});
  fireEvent.change(screen.getByLabelText('Age (years)'),{target:{value:'15'}});
  fireEvent.click(screen.getByRole('button',{name:'Calculate TDEE'}));
  expect(screen.getByRole('alert').textContent).toContain('18–120');
  expect(screen.queryByRole('status')).toBeNull();
 });
});
