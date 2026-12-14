"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Menu, X, Search, ChevronRight, Gift, Trophy, Sparkles, Gamepad2,
  Flame, Star, ShieldCheck, Zap, Users, Play, Coins, Headphones
} from "lucide-react";

const categories = [
  { name: "All Games", icon: "✦", count: "120+" },
  { name: "Arcade", icon: "🕹️", count: "36 games" },
  { name: "Puzzle", icon: "🧩", count: "24 games" },
  { name: "Adventure", icon: "🗺️", count: "18 games" },
  { name: "Strategy", icon: "♟", count: "16 games" },
  { name: "Sports", icon: "⚽", count: "12 games" }
];

const games = [
  { name: "Neon Rush", category: "Arcade", emoji: "🚀", tone: "pink", tag: "POPULAR", players: "2.4k playing", description: "Race through a neon-lit world." },
  { name: "Crystal Quest", category: "Adventure", emoji: "💎", tone: "blue", tag: "NEW", players: "1.8k playing", description: "Explore mysterious crystal lands." },
  { name: "Pixel Arena", category: "Arcade", emoji: "👾", tone: "purple", tag: "TRENDING", players: "3.1k playing", description: "A retro arcade challenge." },
  { name: "Mind Maze", category: "Puzzle", emoji: "🧠", tone: "green", tag: "BRAIN PICK", players: "980 playing", description: "Solve clever puzzles and riddles." },
  { name: "Goal Legends", category: "Sports", emoji: "⚽", tone: "orange", tag: "FAN FAVOURITE", players: "1.2k playing", description: "Show your skills on the field." },
  { name: "Kingdom Tactics", category: "Strategy", emoji: "🏰", tone: "gold", tag: "EDITOR'S PICK", players: "760 playing", description: "Build a kingdom with smart moves." }
];

export default function Home() {
  const [active, setActive] = useState("All Games");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const visible = useMemo(() => games.filter(g =>
    (active === "All Games" || g.category === active) &&
    (g.name.toLowerCase().includes(query.toLowerCase()) || g.category.toLowerCase().includes(query.toLowerCase()))
  ), [active, query]);

  const notice = () => window.alert("This feature is coming soon. VUTTO71 is currently a free-to-play visual prototype.");

  return (
    <main>
      <div className="topline"><span><Sparkles size={13}/> WELCOME TO VUTTO71</span><span className="topline-right">A WORLD OF PLAY, JUST FOR YOU</span></div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">V</span><span>VUTTO<span className="gold">71</span><small>PLAY · EXPLORE · ENJOY</small></span></a>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          <a className="selected" href="#home" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#games" onClick={() => setMobileOpen(false)}>Games</a>
          <a href="#rewards" onClick={() => setMobileOpen(false)}>Daily rewards</a>
          <a href="#community" onClick={() => setMobileOpen(false)}>Community</a>
        </nav>
        <div className="nav-actions"><Link className="login-btn" href="/login">Log in</Link><Link className="join-btn" href="/login?mode=signup">Join free <ChevronRight size={16}/></Link></div>
        <button className="menu-btn" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> YOUR NEXT ADVENTURE STARTS HERE</div>
          <h1>Play beyond<br/>the <span>ordinary.</span></h1>
          <p className="hero-desc">Discover exciting games, take on new challenges, and make every moment count. Your world of fun starts at VUTTO71.</p>
          <div className="hero-buttons"><a className="primary-btn" href="#games"><Gamepad2 size={18}/> Explore games <ChevronRight size={17}/></a><Link className="secondary-btn" href="/login"><Trophy size={17}/> How it works</Link></div>
          <div className="hero-stats"><div><strong>120<span>+</span></strong><small>GAMES TO EXPLORE</small></div><i/><div><strong>100<span>%</span></strong><small>FREE TO PLAY</small></div><i/><div><strong>∞</strong><small>FUN TO DISCOVER</small></div></div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="hero-glow"/>
          <div className="hero-cube">✦</div>
          <div className="float-card float-card-one"><span className="float-icon">🏆</span><span><b>New challenges</b><small>Ready when you are</small></span></div>
          <div className="float-card float-card-two"><span className="float-icon">🎮</span><span><b>Find your game</b><small>Play your way</small></span></div>
          <div className="art-caption"><Sparkles size={14}/> UNLOCK YOUR PLAYFUL SIDE</div>
        </div>
      </section>

      <div className="ticker"><div className="ticker-track"><span>✦ PLAY YOUR WAY</span><span>✧ DISCOVER SOMETHING NEW</span><span>✦ GOOD VIBES ONLY</span><span>✧ FREE TO PLAY</span><span>✦ PLAY YOUR WAY</span><span>✧ DISCOVER SOMETHING NEW</span></div></div>

      <section className="games-section wrap" id="games">
        <div className="section-head"><div><div className="eyebrow">THE PLAYGROUND</div><h2>Find your <span>next game.</span></h2><p>Pick a category, explore the collection, and find your kind of fun.</p></div><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search games..."/></div></div>
        <div className="category-row">{categories.map(c => <button key={c.name} onClick={() => setActive(c.name)} className={active === c.name ? "category active" : "category"}><span>{c.icon}</span>{c.name}<small>{c.count}</small></button>)}</div>
        <div className="game-grid">{visible.map((g, i) => <article className="game-card" key={g.name}><div className={"game-art " + g.tone}><span className="game-tag">{g.tag}</span><span className="game-emoji">{g.emoji}</span><span className="art-spark">✦</span><span className="art-ring"/></div><div className="game-info"><div className="game-meta"><span>{g.category}</span><span><Users size={13}/>{g.players}</span></div><h3>{g.name}</h3><p>{g.description}</p><button className="play-btn" onClick={notice}>Preview game <Play size={14}/></button></div></article>)}</div>
        {visible.length === 0 && <div className="empty-state">No games found. Try another search.</div>}
        <div className="center"><button className="outline-btn" onClick={notice}>Explore all games <ChevronRight size={16}/></button></div>
      </section>

      <section className="rewards-section" id="rewards"><div className="wrap rewards-inner"><div className="reward-icon"><Gift size={32}/></div><div><div className="eyebrow">A LITTLE EXTRA FUN</div><h2>Make every day a <span>play day.</span></h2><p>Check back for fresh challenges, community activities, and fun surprises.</p></div><Link className="join-btn" href="/login">Discover rewards <ChevronRight size={16}/></Link></div></section>

      <section className="features wrap" id="community"><div className="section-head"><div><div className="eyebrow">WHY VUTTO71</div><h2>Good games. <span>Good energy.</span></h2></div></div><div className="feature-grid"><div className="feature"><span><Zap/></span><h3>Instant discovery</h3><p>Find something fun with a simple, easy-to-explore game collection.</p></div><div className="feature"><span><ShieldCheck/></span><h3>Play for fun</h3><p>Enjoy a free-to-play experience. Virtual points have no cash value and cannot be redeemed.</p></div><div className="feature"><span><Headphones/></span><h3>Made for everyone</h3><p>A friendly, mobile-first experience built around games and community.</p></div></div></section>

      <footer><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark">V</span><span>VUTTO<span className="gold">71</span><small>PLAY · EXPLORE · ENJOY</small></span></a><p>© 2026 VUTTO71. Made for fun.</p><div className="footer-note">Free-to-play only · No cash prizes · No wagering</div></div></footer>
      <div className="mobile-bottom"><a href="#home">⌂<small>Home</small></a><a href="#games">🎮<small>Games</small></a><a href="#rewards">✧<small>Rewards</small></a><a href="#community">♧<small>Community</small></a></div>
    </main>
  );
}
