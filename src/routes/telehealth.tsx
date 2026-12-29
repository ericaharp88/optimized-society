import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/telehealth')({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: '/skin-care', statusCode: 301 }); },
});
