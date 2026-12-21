import { createFileRoute,Link } from '@tanstack/react-router';
import { pageHead } from '@/components/site';
export const Route=createFileRoute('/unauthorized')({staticData: { sitemap: false },head:()=>({meta:[...pageHead('Administrator access required','Administrator access is required to manage Pep & Purpose by Erica catalog.').meta,{name:'robots',content:'noindex'}]}),component:Unauthorized});
function Unauthorized(){return <div className="max-w-xl mx-auto px-6 py-24"><h1 className="text-4xl font-bold">Administrator access required</h1><p className="my-6">Your account is signed in but has not been given administrator access. Ask the site owner to assign your account.</p><Link to="/" className="underline">Return home</Link></div>}
