import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: wallet }, { data: transactions }, { data: referrals }] = await Promise.all([
    supabase.from("profiles").select("username,display_name,referral_code,created_at").eq("id", user.id).maybeSingle(),
    supabase.from("wallets").select("points").eq("user_id", user.id).maybeSingle(),
    supabase.from("wallet_transactions").select("amount,reason,created_at").eq("user_id", user.id).order("created_at", {ascending:false}).limit(8),
    supabase.from("referrals").select("id,status,created_at").eq("referrer_id", user.id),
  ]);

  return (
    <main className="member-shell">
      <header className="member-nav"><Link href="/" className="auth-brand"><span className="brand-mark">V</span><span>VUTTO<span className="gold">71</span><small>MEMBER SPACE</small></span></Link><div><span className="member-email">{user.email}</span><form action="/auth/signout" method="post"><button className="member-signout">Sign out</button></form></div></header>
      <section className="member-content">
        <div className="eyebrow">YOUR PERSONAL SPACE</div><h1>Hey, {profile?.display_name || profile?.username || "player"} 👋</h1><p className="member-muted">Welcome to your VUTTO71 dashboard.</p>
        <div className="member-stats">
          <article><small>DEMO POINTS</small><strong>{(wallet?.points ?? 0).toLocaleString()}</strong><span>Non-redeemable · No cash value</span></article>
          <article><small>YOUR REFERRALS</small><strong>{referrals?.length ?? 0}</strong><span>Friends who joined with your code</span></article>
          <article><small>ACCOUNT</small><strong>Active</strong><span>{user.email_confirmed_at ? "Email confirmed" : "Email pending confirmation"}</span></article>
        </div>
        <div className="member-grid">
          <section className="member-panel"><div className="panel-heading"><h2>Recent points activity</h2><span>Demo ledger</span></div>{transactions?.length ? <ul className="transaction-list">{transactions.map((item,i)=><li key={i}><span><b>{item.reason}</b><small>{new Date(item.created_at).toLocaleString()}</small></span><strong className={item.amount >= 0 ? "positive" : "negative"}>{item.amount > 0 ? "+" : ""}{item.amount}</strong></li>)}</ul> : <p className="member-muted">Your activity will appear here.</p>}</section>
          <section className="member-panel"><div className="panel-heading"><h2>Invite friends</h2><span>Referral code</span></div><div className="referral-code">{profile?.referral_code ?? "Not available"}</div><p className="member-muted">Share this code when friends create an account. Referral rewards are not enabled yet.</p><button className="copy-referral" onClick="copy-placeholder">Your referral code</button></section>
        </div>
        <Link href="/" className="back-home">← Explore games</Link>
      </section>
    </main>
  );
}
