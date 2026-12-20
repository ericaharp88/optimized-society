import { describe, expect, it } from 'vitest';
import { isRedirect } from '@tanstack/react-router';
import { Route as admin } from '@/routes/_authenticated/admin';
import { Route as auth } from '@/routes/auth';
import { Route as login } from '@/routes/login';
import { Route as reset } from '@/routes/reset-password';

describe('Retired administrator tools', () => {
  for (const [path, route] of [['/admin', admin], ['/auth', auth], ['/login', login], ['/reset-password', reset]] as const) {
    it(`${path} redirects home instead of opening an admin screen`, () => {
      let thrown: unknown;
      try { route.options.beforeLoad?.({} as never); } catch (error) { thrown = error; }
      expect(isRedirect(thrown)).toBe(true);
      if (!isRedirect(thrown)) throw new Error('Expected a redirect');
      expect(thrown.options.to).toBe('/');
      expect(thrown.status).toBe(301);
      expect(route.options.staticData?.sitemap).toBe(false);
    });
  }
});
