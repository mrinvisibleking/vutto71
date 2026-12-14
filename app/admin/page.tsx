import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  if (user.app_metadata?.role !== "admin") redirect("/dashboard");

  const [{ count: users }, { count: games }, { count: categories }, { count: referrals }] = await Promise.all([
    supabase.from("profiles").select("*", {count:"exact",head:true}),
    supabase.from("games").select("*", {count:"exact",head:true}),
    supabase.from("game_categories").select("*", {count:"exact",head:true}),
    supabase.from("referrals").select("*", {count:"exact",head:true}),
  ]);

  return <main className="member-shell"><header className="member-nav"><Link href="/" className="auth-brand"><span className="brand-mark">V</span><span>VUTTO<span className="gold">71</span><small>ADMIN CONTROL</small></span></Link><Link href="/dashboard" className="member-signout">Member dashboard</Link></header><section className="member-content"><div className="eyebrow">PLATFORM OVERVIEW</div><h1>Admin dashboard</h1><p className="member-muted">Read-only overview. Admin access is controlled by Supabase app_metadata.role.</p><div className="member-stats"><article><small>REGISTERED USERS</small><strong>{users ?? 0}</strong><span>Profiles in database</span></article><article><small>GAME CATALOGUE</small><strong>{games ?? 0}</strong><span>Games currently listed</span></article><article><small>CATEGORIES</small><strong>{categories ?? 0}</strong><span>Available game categories</span></article></div><section className="member-panel"><div className="panel-heading"><h2>Referral activity</h2><span>{referrals ?? 0} tracked referrals</span></div><p className="member-muted">Admin content editing and user moderation tools are the next development phase.</p></section><Link href="/" className="back-home">← Return to website</Link></section></main>;
}
