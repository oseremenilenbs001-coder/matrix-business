import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, BarChart3, Boxes, CheckCircle2, ChefHat, ClipboardList, CreditCard, Menu, Package, ShieldCheck, ShoppingBag, Users, X, Zap } from 'lucide-react';
import './styles.css';
import Dashboard from './dashboard';
import { AuthPanel, AccountHome } from './AccountPages';
import { supabase, isSupabaseConfigured } from './supabaseClient';

function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [business, setBusiness] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Restaurant / Café');
  const [notice, setNotice] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) { setUser(data.session.user); setPage('account'); }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) setPage('account');
      else if (page === 'account') setPage('home');
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  function authenticated(nextUser) { setUser(nextUser); setPage('account'); }
  async function signOut() { if (supabase) await supabase.auth.signOut(); setUser(null); setPage('home'); }

  function submit(e) {
    e.preventDefault();
    if (!business.trim() || !email.trim()) return;
    setNotice(`Thanks! The setup preview for ${business} is ready to explore. Account creation is not connected yet.`);
    setPage('home');
  }

  if (page === 'dashboard') return <Dashboard onExit={() => setPage('home')} />;
  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#" onClick={() => setPage('home')}><span className="brand-mark">M</span><span>MATRIX <b>BUSINESS</b></span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#features" onClick={() => setMenuOpen(false)}>Features</a><a href="#industries" onClick={() => setMenuOpen(false)}>Who it's for</a>
        <button className="login-link" onClick={() => {setPage("dashboard");setMenuOpen(false)}}>Demo dashboard</button><button className="login-link" onClick={() => {setPage('login');setMenuOpen(false)}}>Log in</button>
        <button className="btn btn-small" onClick={() => {setPage('signup');setMenuOpen(false)}}>Get started <ArrowRight size={16}/></button>
      </nav>
    </header>

    {page === 'account' && user ? <AccountHome user={user} onSignOut={signOut}/> : page === 'signup' || page === 'login' ? <><button className="back account-back" onClick={() => setPage('home')}>← Back to home</button><AuthPanel mode={page} onAuthenticated={authenticated} onSwitch={() => setPage(page === 'signup' ? 'login' : 'signup')}/></> : <>
      <main>
        <section className="hero">
          <div className="hero-copy"><span className="eyebrow"><Zap size={14}/> ONE WORKSPACE. MORE CONTROL.</span><h1>Run smarter.<br/><span>Grow faster.</span></h1><p>Take control of sales, stock, customers and daily operations with one clear view of your business.</p><div className="hero-actions"><button className="btn" onClick={() => setPage('signup')}>Get started <ArrowRight size={18}/></button><button className="text-link" onClick={() => setPage("dashboard")}>Explore demo dashboard <ArrowRight size={16}/></button></div><div className="trust"><ShieldCheck size={17}/> Built to bring your business operations together</div></div>
          <div className="dashboard-card"><div className="dash-head"><div><span className="dash-label">BUSINESS OVERVIEW</span><h3>Good morning 👋</h3><p>Here's a preview of your workspace.</p></div><span className="live-dot">● Demo</span></div><div className="stat-grid"><div className="stat"><span>Workspace tools</span><strong>06</strong><em>Sales, stock and operations</em></div><div className="stat"><span>Business types</span><strong>02</strong><em>Retail and hospitality</em></div><div className="stat"><span>Products</span><strong>126</strong><em>Across your catalogue</em></div><div className="stat"><span>Customers</span><strong>198</strong><em>Customer records</em></div></div><div className="chart"><div className="chart-title">Your workspace <span>Tools at a glance</span></div><div className="bars">{[38,58,45,78,55,92,68].map((h,i)=><i key={i} style={{height:h+'%'}} />)}</div><div className="days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div>
        </section>
        <section className="metrics"><div><strong>01</strong><span>Connected workspace</span></div><div><strong>02</strong><span>Industry-ready tools</span></div><div><strong>03</strong><span>Clear business insights</span></div></section>
        <section className="section" id="features"><div className="section-heading"><span className="eyebrow">YOUR BUSINESS, IN ONE PLACE</span><h2>Less juggling.<br/><span>More doing.</span></h2><p>Manage the moving parts of your business without jumping between disconnected tools.</p></div><div className="feature-grid">
          {[[BarChart3,'Business dashboard','See key activity and performance at a glance.'],[ShoppingBag,'Sales & orders','Keep orders organised from sale to fulfilment.'],[Boxes,'Inventory control','Track products, ingredients and stock levels.'],[Users,'Customers & team','Keep customer and employee information organised.'],[CreditCard,'Finance & reports','Understand income, expenses and business trends.'],[ClipboardList,'Operations','Bring everyday tasks and workflows together.']].map(([Icon,title,desc])=><article className="feature" key={title}><span className="feature-icon"><Icon/></span><h3>{title}</h3><p>{desc}</p></article>)}
        </div></section>
        <section className="industries" id="industries"><div className="section-heading"><span className="eyebrow">FLEXIBLE BY DESIGN</span><h2>Tools that fit<br/><span>the way you work.</span></h2><p>Start with the tools your business needs. Add specialised workflows as you grow.</p></div><div className="industry-grid"><article><span className="feature-icon"><ChefHat/></span><h3>Restaurants & cafés</h3><p>Menu management, table orders, kitchen workflow and ingredient tracking.</p></article><article><span className="feature-icon"><Package/></span><h3>Retail & general SMEs</h3><p>Product catalogues, stock control, suppliers, purchase orders and invoicing.</p></article></div></section>
        <section className="cta"><div><span className="eyebrow">MAKE YOUR NEXT MOVE</span><h2>Build a better way<br/>to run your business.</h2><p>One workspace. A clearer view. More room to grow.</p></div><button className="btn" onClick={() => setPage('signup')}>Get started <ArrowRight size={18}/></button></section>
      </main>
      <footer><a className="brand" href="#"><span className="brand-mark">M</span><span>MATRIX <b>BUSINESS</b></span></a><span>Run smarter. Grow faster.</span><small>© 2026 Matrix Business. All rights reserved.</small></footer>
      {notice && <div className="toast"><CheckCircle2 size={18}/>{notice}<button onClick={()=>setNotice('')}><X size={16}/></button></div>}
    </>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);