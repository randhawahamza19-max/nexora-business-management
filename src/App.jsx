import { useState } from "react";
import {
  LayoutDashboard, Users, Receipt, Wallet, ChartNoAxesCombined,
  Settings, Search, Bell, Plus, ArrowUpRight, ArrowDownRight,
  Menu, X, TrendingUp, CreditCard, ShoppingBag
} from "lucide-react";
import "./App.css";
import Clients from "./components/Clients";
import Invoices from "./components/Invoices";
import Transactions from "./components/Transactions";
import Analytics from "./components/Analytics";
import BusinessSettings from "./components/Settings";

const initialTransactions = [
  { name: "Acme Corporation", type: "Website Development", date: "Dec 12, 2026", amount: 2400, status: "Paid" },
  { name: "Bright Solutions", type: "UI/UX Design", date: "Dec 11, 2026", amount: 850, status: "Pending" },
  { name: "Nova Technologies", type: "Monthly Retainer", date: "Dec 10, 2026", amount: 1600, status: "Paid" },
  { name: "Urban Creative", type: "Brand Identity", date: "Dec 09, 2026", amount: 1200, status: "Overdue" }
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Clients", icon: Users },
  { label: "Invoices", icon: Receipt },
  { label: "Transactions", icon: Wallet },
  { label: "Analytics", icon: ChartNoAxesCombined },
  { label: "Settings", icon: Settings }
];

function App() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [transactions] = useState(initialTransactions);

  const money = value => "$" + value.toLocaleString("en-US");

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="#">
          <span className="brand-mark">N</span>
          <span>NEXORA<small>BUSINESS MANAGEMENT</small></span>
        </a>

        <div className="workspace">
          <span className="workspace-icon">N</span>
          <span><strong>Nexora Workspace</strong><small>Business account</small></span>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${active === item.label ? "active" : ""}`}
                onClick={() => { setActive(item.label); setMenuOpen(false); }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon">✦</span>
            <strong>Need assistance?</strong>
            <p>Manage your business with confidence.</p>
            <button onClick={() => setActive("Settings")}>Explore settings <ArrowUpRight size={14}/></button>
          </div>
          <div className="profile">
            <div className="avatar">N</div>
            <span><strong>Nexora Admin</strong><small>Administrator</small></span>
            <Settings size={17}/>
          </div>
        </div>
      </aside>

      {menuOpen && <button className="mobile-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X/> : <Menu/>}
          </button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions">
            <label className="search-box">
              <Search size={17}/>
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button" aria-label="Notifications"><Bell size={19}/><i/></button>
            <div className="top-avatar">N</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">SUNDAY, DECEMBER 13, 2026</p>
              <h1>{active === "Overview" ? "Business overview" : active}</h1>
              <p className="subtitle">Here's what's happening with your business today.</p>
            </div>
            <button className="primary-button" onClick={() => setActive("Invoices")}><Plus size={18}/> Create invoice</button>
          </section>

          {active === "Overview" ? (
            <>
              <section className="stats-grid">
                <article className="stat-card">
                  <div className="stat-top"><span>Total revenue</span><span className="stat-icon green"><TrendingUp/></span></div>
                  <h2>$24,580</h2>
                  <p className="positive"><ArrowUpRight size={15}/> 12.8% <span>vs last month</span></p>
                  <div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
                </article>
                <article className="stat-card">
                  <div className="stat-top"><span>Total clients</span><span className="stat-icon blue"><Users/></span></div>
                  <h2>128</h2>
                  <p className="positive"><ArrowUpRight size={15}/> 8.2% <span>vs last month</span></p>
                  <div className="sparkline blue-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
                </article>
                <article className="stat-card">
                  <div className="stat-top"><span>Outstanding</span><span className="stat-icon orange"><Wallet/></span></div>
                  <h2>$3,240</h2>
                  <p className="negative"><ArrowDownRight size={15}/> 2.4% <span>vs last month</span></p>
                  <div className="sparkline orange-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
                </article>
                <article className="stat-card">
                  <div className="stat-top"><span>Invoices paid</span><span className="stat-icon purple"><CreditCard/></span></div>
                  <h2>86</h2>
                  <p className="positive"><ArrowUpRight size={15}/> 14.6% <span>vs last month</span></p>
                  <div className="sparkline purple-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
                </article>
              </section>

              <section className="content-grid">
                <article className="panel revenue-panel">
                  <div className="panel-heading">
                    <div><h3>Revenue overview</h3><p>Track your income performance</p></div>
                    <select defaultValue="7"><option value="7">Last 7 months</option><option value="30">Last 30 days</option></select>
                  </div>
                  <div className="chart-summary"><strong>$24,580</strong><span className="positive">+12.8%</span></div>
                  <div className="chart">
                    <div className="chart-lines"><i/><i/><i/><i/></div>
                    <div className="chart-bars">
                      {[42,65,48,78,56,88,68].map((height,index)=><div className="bar-column" key={index}><div className={`bar ${index===5?"highlight":""}`} style={{height:`${height}%`}}/><span>{["Jun","Jul","Aug","Sep","Oct","Nov","Dec"][index]}</span></div>)}
                    </div>
                  </div>
                </article>

                <article className="panel goals-panel">
                  <div className="panel-heading"><div><h3>Monthly target</h3><p>Revenue goal progress</p></div><span className="target-icon">◎</span></div>
                  <div className="goal-circle"><div><strong>78%</strong><span>Completed</span></div></div>
                  <div className="goal-values"><span>Current revenue</span><strong>$24,580</strong></div>
                  <div className="goal-values"><span>Monthly target</span><strong>$31,500</strong></div>
                  <p className="goal-note">You're doing great! Keep it up.</p>
                </article>
              </section>

              <section className="panel transactions-panel">
                <div className="panel-heading">
                  <div><h3>Recent transactions</h3><p>Your latest business activity</p></div>
                  <button className="text-button" onClick={() => setActive("Transactions")}>View all <ArrowUpRight size={15}/></button>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>CLIENT</th><th>SERVICE</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
                    <tbody>{transactions.map((item,index)=><tr key={index}><td><div className="client-cell"><span>{item.name.charAt(0)}</span><strong>{item.name}</strong></div></td><td>{item.type}</td><td>{item.date}</td><td className="amount">{money(item.amount)}</td><td><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></td></tr>)}</tbody>
                  </table>
                </div>
              </section>
              <p className="demo-note"><ShoppingBag size={14}/> Demo dashboard · Sample business data</p>
            </>
          ) : active === "Clients" ? (
            <Clients />
          ) : active === "Invoices" ? (
            <Invoices />
          ) : active === "Transactions" ? (
            <Transactions />
          ) : active === "Analytics" ? (
            <Analytics />
          ) : active === "Settings" ? (
            <BusinessSettings />
          ) : (
            <section className="panel placeholder-panel">
              <span className="placeholder-icon"><LayoutDashboard size={26}/></span>
              <h2>{active}</h2>
              <p>This workspace module is coming next. Your dashboard is ready.</p>
              <button className="primary-button" onClick={() => setActive("Overview")}>Back to overview</button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
