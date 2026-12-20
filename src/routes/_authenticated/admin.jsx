import { createFileRoute, redirect } from '@tanstack/react-router';

// Preserve old links without exposing the retired administrator tools.
export const Route = createFileRoute('/_authenticated/admin')({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: '/', statusCode: 301 }); },
});
