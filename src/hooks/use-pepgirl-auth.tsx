import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter, useNavigate } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
type SiteUser={id:string;email:string;role:'admin'|'user'};
const AuthContext=createContext<{user:SiteUser|null;loading:boolean;logout:()=>Promise<void>}>({user:null,loading:true,logout:async()=>{}});
export function PepgirlAuthProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<SiteUser|null>(null);const [loading,setLoading]=useState(true);const queryClient=useQueryClient();const router=useRouter();const navigate=useNavigate();
 useEffect(()=>{
  let live=true;let generation=0;
  async function synchronize(){const current=++generation;const result=await supabase.auth.getUser();let next:SiteUser|null=null;
   if(result.data.user){const role=await supabase.rpc('has_role',{_user_id:result.data.user.id,_role:'admin'});next={id:result.data.user.id,email:result.data.user.email??'',role:role.data===true?'admin':'user'};}
   if(live&&current===generation){setUser(next);setLoading(false);}
  }
  void synchronize();
  const {data}=supabase.auth.onAuthStateChange(event=>{
   if(event!=='SIGNED_IN'&&event!=='SIGNED_OUT'&&event!=='USER_UPDATED')return;
   if(event==='SIGNED_OUT'){generation++;setUser(null);setLoading(false);}else void Promise.resolve().then(synchronize);
   void router.invalidate();if(event!=='SIGNED_OUT')void queryClient.invalidateQueries();
  });
  return()=>{live=false;data.subscription.unsubscribe();};
 },[queryClient,router]);
 const logout=async()=>{await queryClient.cancelQueries();queryClient.clear();await supabase.auth.signOut();await navigate({to:'/auth',replace:true});};
 return <AuthContext.Provider value={{user,loading,logout}}>{children}</AuthContext.Provider>;
}
export const usePepgirlAuth=()=>useContext(AuthContext);
