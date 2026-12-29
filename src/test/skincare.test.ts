import { describe, expect, it, vi } from 'vitest';
import { isRedirect } from '@tanstack/react-router';
import { Route as telehealth } from '@/routes/telehealth';
import { skincareQueryOptions } from '@/lib/skincare-query';
import { listCatalog } from '@/lib/catalog.functions';

vi.mock('@/lib/catalog.functions', () => ({ listCatalog: vi.fn() }));

describe('Skincare replacement', () => {
  it('redirects old Telehealth links to Skincare and excludes the retired page from the sitemap', () => {
    let thrown: unknown;
    try { telehealth.options.beforeLoad?.({} as never); } catch (error) { thrown = error; }
    expect(isRedirect(thrown)).toBe(true);
    if (!isRedirect(thrown)) throw new Error('Expected redirect');
    expect(thrown.options.to).toBe('/skin-care');
    expect(thrown.status).toBe(301);
    expect(telehealth.options.staticData?.sitemap).toBe(false);
  });

  it('includes skincare brands in catalog order, including brands beyond the first page, but not other categories', async () => {
    vi.mocked(listCatalog).mockResolvedValueOnce({ items: [
      { id: 'routine', name: 'Routine Skin', tags: ['Skin Care'], affiliate_url: 'https://routine.example' },
      { id: 'reseq', name: 'RE:SEQ', tags: ['Skin Care', 'Peptides'], affiliate_url: 'https://reseq.example' },
      { id: 'peptides', name: 'Research', tags: ['Peptides'], affiliate_url: 'https://research.example' },
    ], total: 5, page: 0 } as never).mockResolvedValueOnce({ items: [
      { id: 'auro', name: 'Auro Wellness', tags: ['skin care'], affiliate_url: 'https://auro.example' },
      { id: 'supplements', name: 'Nutrition', tags: ['Supplements'], affiliate_url: 'https://nutrition.example' },
    ], total: 5, page: 1 } as never);
    const options = skincareQueryOptions();
    if (typeof options.queryFn !== 'function') throw new Error('Expected query');
    const result = await options.queryFn({} as never);
    expect(result.map(vendor => vendor.name)).toEqual(['Routine Skin', 'RE:SEQ', 'Auro Wellness']);
    expect(listCatalog).toHaveBeenLastCalledWith({ data: { table: 'vendors', page: 1, q: '' } });
  });
});