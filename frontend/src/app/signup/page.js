"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import supabase from "../../lib/supabase";
import Link from "next/link";

export default function SignupPage(){
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function submit(e){
    e.preventDefault();
    setError("");
    setMessage("");
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          username: username
        }
      }
    });
    if (signUpError){
      setError(signUpError.message);
      return;
    }
    // Check if email confirmation is required
    if (data.user && !data.session){
      setMessage('Check your email to confirm your account before signing in.');
    } else {
      // Auto signed in
      router.push('/');
    }
  }

  return (
    <div style={{padding:24,fontFamily:'Inter, system-ui'}}>
      <h2>Sign up</h2>
      <form onSubmit={submit} style={{display:'grid',gap:8,maxWidth:420}}>
        <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Full name" required />
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" required />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" required />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button type="submit">Create account</button>
        {error && <div style={{color:'red'}}>{error}</div>}
        {message && <div style={{color:'green'}}>{message}</div>}
      </form>
      <p style={{marginTop:12}}>Already have an account? <Link href="/login">Sign in</Link></p>
    </div>
  );
}