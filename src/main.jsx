import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, BarChart3, Boxes, CheckCircle2, ChefHat, ClipboardList, CreditCard, Menu, Package, ShieldCheck, ShoppingBag, Users, X, Zap } from 'lucide-react';
import './styles.css';
import Dashboard from './dashboard';

function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [business, setBusiness] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Restaurant / Café');
  const [notice, setNotice] = useState('');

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

    {page === 'signup' ? <main className="form-wrap"><button className="back" onClick={() => setPage('home')}>← Back to home</button><form className="form-card" onSubmit={submit}>
      <span className="eyebrow">GET STARTED</span><h1>Bring your business together.</h1><p>Tell us a little about your business to preview your setup.</p>
      <label>Business name<input value={business} onChange={e=>setBusiness(e.target.value)} placeholder="e.g. The Corner Café" required /></label>
      <label>Work email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required /></label>
      <label>Business type<select value={category} onChange={e=>setCategory(e.target.value)}><option>Restaurant / Café</option><option>Retail / Shop</option><option>Services</option><option>Other SME</option></select></label>
      <button className="btn full">Continue <ArrowRight size={17}/></button>
      <small>This is a visual prototype. No account or business data is saved.</small>
    </form></main> : page === 'login' ? <main className="form-wrap"><button className="back" onClick={() => setPage('home')}>← Back to home</button><div className="form-card"><span className="eyebrow">WELCOME BACK</span><h1>Log in to Matrix Business</h1><p>Sign-in will be enabled when secure authentication is connected.</p><label>Email<input type="email" placeholder="you@example.com" disabled /></label><label>Password<input type="password" placeholder="Your password" disabled /></label><button className="btn full" disabled>Login coming soon</button></div></main> : <>
      <main>
        <section className="hero">
          <div className="hero-copy"><span className="eyebrow"><Zap size={14}/> ONE WORKSPACE. MORE CONTROL.</span><h1>Run smarter.<br/><span>Grow faster.</span></h1><p>Take control of sales, stock, customers and daily operations with one clear view of your business.</p><div className="hero-actions"><button className="btn" onClick={() => setPage('signup')}>Get started <ArrowRight size={18}/></button><button className="text-link" onClick={() => setPage("dashboard")}>Explore demo dashboard <ArrowRight size={16}/></button></div><div className="trust"><ShieldCheck size={17}/> Built to bring your business operations together</div></div>
          <div className="dashboard-card"><div className="dash-head"><div><span className="dash-label">BUSINESS OVERVIEW</span><h3>Good morning 👋</h3><p>Here's a preview of your workspace.</p></div><span className="live-dot">● Demo</span></div><div className="stat-grid"><div className="stat"><span>Total sales</span><strong>₦842,500</strong><em>↗ 12.8% this month</em></div><div className="stat"><span>Orders</span><strong>284</strong><em>↗ 8.2% this month</em></div><div className="stat"><span>Products</span><strong>126</strong><em>Across your catalogue</em></div><div className="stat"><span>Customers</span><strong>198</strong><em>Customer records</em></div></div><div className="chart"><div className="chart-title">Sales activity <span>Last 7 days</span></div><div className="bars">{[38,58,45,78,55,92,68].map((h,i)=><i key={i} style={{height:h+'%'}} />)}</div><div className="days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div>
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