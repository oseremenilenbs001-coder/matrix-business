import React, {useEffect, useState} from 'react';
import {ArrowRight, LogOut, Building2, ShieldCheck} from 'lucide-react';
import {supabase, isSupabaseConfigured} from './supabaseClient';

const types=[
 ['restaurant_cafe','Restaurant / Café'],
 ['retail_shop','Retail / Shop'],
 ['services','Services'],
 ['other_sme','Other SME']
];

export function AuthPanel({mode,onAuthenticated,onSwitch}){
 const [fullName,setFullName]=useState('');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const [error,setError]=useState('');
 async function submit(e){
  e.preventDefault();setBusy(true);setError('');setMessage('');
  try{
   if(!isSupabaseConfigured) throw new Error('Account services are not configured yet. Add the Supabase project values using the setup guide.');
   if(mode==='signup'){
    const {data,error}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{full_name:fullName.trim()}}});
    if(error) throw error;
    if(data.session){onAuthenticated(data.session.user)}
    else setMessage('Account created. Check your email for the confirmation link, then return here and log in.');
   }else{
    const {data,error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
    if(error) throw error;
    onAuthenticated(data.user);
   }
  }catch(err){setError(err.message||'Something went wrong. Please try again.')}
  finally{setBusy(false)}
 }
 return <main className="form-wrap"><div className="form-card">
  <span className="eyebrow"><ShieldCheck size={14}/> SECURE ACCOUNT ACCESS</span>
  <h1>{mode==='signup'?'Create your account':'Welcome back'}</h1>
  <p>{mode==='signup'?'Create your personal login first. You will set up your business after confirming your email.':'Log in to access the businesses connected to your account.'}</p>
  {!isSupabaseConfigured&&<div className="account-notice">Account setup is not connected yet. Follow the Supabase setup steps in the project README before enabling real registrations.</div>}
  <form onSubmit={submit}>
   {mode==='signup'&&<label>Full name<input value={fullName} onChange={e=>setFullName(e.target.value)} autoComplete="name" minLength="2" maxLength="80" required placeholder="Your full name"/></label>}
   <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required placeholder="you@example.com"/></label>
   <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==='signup'?'new-password':'current-password'} minLength="8" required placeholder="At least 8 characters"/></label>
   {error&&<div className="account-error" role="alert">{error}</div>}
   {message&&<div className="account-notice" role="status">{message}</div>}
   <button className="btn full" disabled={busy||!isSupabaseConfigured}>{busy?'Please wait…':mode==='signup'?'Create account':'Log in'} <ArrowRight size={17}/></button>
  </form>
  <small>Use a unique password. Never share your password or verification link.</small>
  <button className="account-switch" onClick={onSwitch}>{mode==='signup'?'Already registered? Log in':'New to Matrix Business? Create an account'}</button>
 </div></main>;
}

export function AccountHome({user,onSignOut}){
 const [businesses,setBusinesses]=useState([]);
 const [name,setName]=useState('');
 const [kind,setKind]=useState('restaurant_cafe');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [loading,setLoading]=useState(true);
 async function load(){
  setLoading(true);setError('');
  const {data,error}=await supabase.from('business_memberships').select('role,businesses(id,name,business_type,created_at)').eq('user_id',user.id);
  if(error)setError(error.message);else setBusinesses((data||[]).map(x=>({...x.businesses,role:x.role})).filter(Boolean));
  setLoading(false);
 }
 useEffect(()=>{load()},[user.id]);
 async function create(e){
  e.preventDefault();setBusy(true);setError('');
  const {data,error}=await supabase.rpc('create_business',{business_name:name,business_kind:kind});
  if(error)setError(error.message);else{setName('');await load()}
  setBusy(false);
 }
 const labels=Object.fromEntries(types);
 return <main className="account-page"><section className="account-card">
  <div className="account-top"><span className="eyebrow"><Building2 size={14}/> YOUR WORKSPACE</span><button className="account-logout" onClick={onSignOut}><LogOut size={15}/> Log out</button></div>
  <h1>Your businesses</h1><p>Signed in as <b>{user.email}</b>. Each business has its own membership and access boundary.</p>
  {loading?<p>Loading your business list…</p>:businesses.length>0?<div className="business-list">{businesses.map(b=><article key={b.id}><div><b>{b.name}</b><small>{labels[b.business_type]||'Business'} · {b.role}</small></div><span className="account-tag">Account created</span></article>)}</div>:<div className="account-notice">You have not created or joined a business yet. Set up your first business below.</div>}
  <form onSubmit={create} className="business-form"><h2>Create a business</h2><label>Business name<input value={name} onChange={e=>setName(e.target.value)} minLength="2" maxLength="100" required placeholder="e.g. Cornerstone Café"/></label><label>Business type<select value={kind} onChange={e=>setKind(e.target.value)}>{types.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>{error&&<div className="account-error" role="alert">{error}</div>}<button className="btn" disabled={busy}>{busy?'Creating…':'Create business'} <ArrowRight size={17}/></button></form>
  <div className="account-notice">This phase creates accounts and business memberships only. Live sales, inventory, staff permissions and financial records are not connected yet.</div>
 </section></main>;
}
