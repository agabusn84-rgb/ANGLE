'use client';
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useRouter } from 'next/navigation';
export default function SignUpPage(){
  const router = useRouter();
  const [email,setEmail]=useState(''); const [username,setUsername]=useState(''); const [password,setPassword]=useState('');
  const [loading,setLoading]=useState(false); const [error,setError]=useState(''); const [info,setInfo]=useState('');
  const SUPABASE_OK = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  useEffect(()=>{ if(!SUPABASE_OK) return; const check=async()=>{ try{ const { data } = await supabase.auth.getUser(); if(data?.user) router.push('/feed'); }catch(e){} }; check(); },[router, SUPABASE_OK]);
  const handleSignUp=async(e)=>{ e.preventDefault(); setError(''); setInfo(''); if(!SUPABASE_OK){ setError('Supabase not configured.'); return; } if(!email||!password||!username){ setError('Please fill all fields.'); return;} if(password.length<6){ setError('Password must be at least 6 characters.'); return;} setLoading(true); try{ const { data, error:signError } = await supabase.auth.signUp({ email, password, options:{ data:{ username } } }); if(signError) throw signError; if(data?.user && !data?.session) setInfo('Check your email to confirm your account.'); if(data?.session) router.push('/feed'); }catch(err){ setError(err.message||'Failed to sign up'); }finally{ setLoading(false);} };
  const handleOAuth=async(provider)=>{ if(!SUPABASE_OK){ setError('Supabase not configured'); return;} setLoading(true); setError(''); try{ await supabase.auth.signInWithOAuth({ provider }); }catch(err){ setError(err.message||'OAuth failed'); }finally{ setLoading(false);} };
  return (
    <div className="min-h-screen flex">
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-800 via-indigo-900 to-black items-center justify-center p-12">
        <div className="max-w-md text-center">
          <h1 className="text-6xl font-extrabold text-white tracking-tight mb-4">ANGLE</h1>
          <p className="text-gray-300 mb-6 text-lg">Capture your angle. Share your perspective.</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8 bg-black">
        <div className="w-full max-w-md bg-white/5 backdrop-blur rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-2">Create your account</h2>
          <form onSubmit={handleSignUp} className="space-y-4">
            <div><label className="text-xs text-gray-300">Email</label><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg bg-black/30 text-white" /></div>
            <div><label className="text-xs text-gray-300">Username</label><input value={username} onChange={(e)=>setUsername(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg bg-black/30 text-white" /></div>
            <div><label className="text-xs text-gray-300">Password</label><input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg bg-black/30 text-white" /></div>
            {error && <div className="text-sm text-red-400">{error}</div>}
            {info && <div className="text-sm text-green-400">{info}</div>}
            <button type="submit" disabled={loading} className="w-full mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white">{loading ? 'Creating account...' : 'Sign up'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
