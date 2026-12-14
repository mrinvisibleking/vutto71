"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [referral, setReferral] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: window.location.origin + "/auth/callback?next=/dashboard",
            data: { username: username.trim(), display_name: username.trim(), referral_code: referral.trim().toUpperCase() },
          },
        });
        if (error) throw error;
        if (data.session) router.push("/dashboard");
        else setMessage("Account created. Check your email to confirm your account, then log in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="auth-brand"><span className="brand-mark">V</span><span>VUTTO<span className="gold">71</span><small>PLAY · EXPLORE · ENJOY</small></span></Link>
        <div className="eyebrow">YOUR PLAYGROUND AWAITS</div>
        <h1>{mode === "login" ? "Welcome back." : "Join the fun."}</h1>
        <p className="auth-sub">Free to play. Easy to explore. Always for fun.</p>
        <div className="auth-tabs">
          <button className={mode === "login" ? "active" : ""} onClick={() => {setMode("login");setMessage("");}}>Log in</button>
          <button className={mode === "signup" ? "active" : ""} onClick={() => {setMode("signup");setMessage("");}}>Create account</button>
        </div>
        <form onSubmit={submit} className="auth-form">
          {mode === "signup" && <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} minLength={3} maxLength={24} required placeholder="Choose a username"/></label>}
          <label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
          <label>Password<input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} value={password} onChange={e=>setPassword(e.target.value)} required placeholder="At least 8 characters"/></label>
          {mode === "signup" && <label>Referral code <span className="optional">(optional)</span><input value={referral} onChange={e=>setReferral(e.target.value)} maxLength={20} placeholder="Enter referral code"/></label>}
          <button className="auth-submit" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Log in to VUTTO71" : "Create free account"}</button>
        </form>
        {message && <p className="auth-message" role="status">{message}</p>}
        <p className="auth-legal">By continuing, you agree this is a free-to-play experience. Demo points have no cash value and cannot be redeemed.</p>
        <Link href="/" className="back-home">← Back to homepage</Link>
      </section>
    </main>
  );
}
