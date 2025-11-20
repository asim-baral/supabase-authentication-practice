"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import supabase from "../../lib/supabase";
import Link from "next/link";

export default function LoginPage(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Redirect if already logged in
    async function checkUser(){
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        router.push('/');
      }
    }
    checkUser();
  }, [router]);

  async function submit(e){
    e.preventDefault();
    setError("");
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (signInError){
      setError(signInError.message);
      return;
    }
    // success
    router.push('/');
  }

  return (
    <div style={{padding:24,fontFamily:'Inter, system-ui'}}>
      <h2>Sign in</h2>
      <form onSubmit={submit} style={{display:'grid',gap:8,maxWidth:360}}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" required />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button type="submit">Sign in</button>
        {error && <div style={{color:'red'}}>{error}</div>}
      </form>
      <p style={{marginTop:12}}>Don't have an account? <Link href="/signup">Sign up</Link></p>
    </div>
  );
}