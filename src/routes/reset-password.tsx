import { createFileRoute, redirect } from '@tanstack/react-router';

// Preserve old links without exposing the retired administrator tools.
export const Route = createFileRoute('/reset-password')({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: '/', statusCode: 301 }); },
});
