import { createFileRoute, useHydrated } from '@tanstack/react-router';
import { useEffect,useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { pageHead } from '@/components/site';
export const Route=createFileRoute('/reset-password')({staticData: { sitemap: false },head:()=>({meta:[...pageHead('Reset password','Choose a new password for your Optimized Society account.').meta,{name:'robots',content:'noindex'}]}),component:Reset});
function Reset(){const ready=useHydrated();const [recovery,setRecovery]=useState(false);const [password,setPassword]=useState('');const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);
 useEffect(()=>{setRecovery(new URLSearchParams(window.location.hash.slice(1)).get('type')==='recovery');const {data}=supabase.auth.onAuthStateChange(event=>{if(event==='PASSWORD_RECOVERY')setRecovery(true);});return()=>data.subscription.unsubscribe();},[]);
 async function submit(e:React.FormEvent){e.preventDefault();if(!recovery){setMessage('Open the password reset link from your email.');return;}setBusy(true);const result=await supabase.auth.updateUser({password});setMessage(result.error?result.error.message:'Password updated. You can sign in with your new password.');setBusy(false);}
 return <div className="max-w-md mx-auto px-6 py-24"><h1 className="text-4xl font-black mb-8">Reset password</h1><form onSubmit={submit}><label htmlFor="new-password">New password</label><Input id="new-password" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} className="my-4"/><Button disabled={!ready||busy||!recovery}>Save new password</Button><p role="status" className="mt-4">{message||(!recovery?'Open the reset link from your email to continue.':'')}</p></form></div>;
}
