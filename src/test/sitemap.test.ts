import { describe, expect, it } from 'vitest';
import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import { sitemapStaticPaths, sitemapXML } from '@/lib/sitemap';

describe('Public sitemap', () => {
  it('includes public pages but excludes private subtrees and redirects', () => {
    const root = createRootRoute({ staticData: { sitemap: false } });
    const home = createRoute({ getParentRoute: () => root, path: '/', staticData: { sitemap: true } });
    const vendors = createRoute({ getParentRoute: () => root, path: 'vendors', staticData: { sitemap: true } });
    const login = createRoute({ getParentRoute: () => root, path: 'login', staticData: { sitemap: false } });
    const privateRoute = createRoute({ getParentRoute: () => root, path: 'admin', staticData: { sitemap: 'exclude-subtree' } });
    const child = createRoute({ getParentRoute: () => privateRoute, path: 'data', staticData: { sitemap: true } });
    const router = createRouter({ routeTree: root.addChildren([home, vendors, login, privateRoute.addChildren([child])]) });
    expect(sitemapStaticPaths(router)).toEqual(['/', '/vendors']);
  });
  it('uses the public domain and never invents modification dates', () => {
    const xml = sitemapXML('https://optimizedsociety.com', [{ path: '/' }, { path: '/vendors' }, { path: '/vendors' }]);
    expect(xml.match(/<url>/g)).toHaveLength(2);
    expect(xml).toContain('<loc>https://optimizedsociety.com/vendors</loc>');
    expect(xml).not.toContain('lastmod');
    expect(() => sitemapXML('https://optimizedsociety.com', [{ path: '//external.com' }])).toThrow();
  });
});