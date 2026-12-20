import { describe, expect, it } from 'vitest';
import { isPeptideVendor } from '@/lib/vendor-category';

describe('Homepage vendor sections', () => {
  it('keeps research peptide vendors in the exact vendors section', () => {
    expect(isPeptideVendor({ tags: ['Peptides', 'Research'] })).toBe(true);
  });
  it('places every non-peptide category in Beyond peptides', () => {
    for (const tag of ['Skin Care', 'Supplements', 'Clothes', 'Telehealth']) {
      expect(isPeptideVendor({ tags: [tag] })).toBe(false);
    }
  });
});