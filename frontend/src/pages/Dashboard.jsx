import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";
import { getItems } from "../services/item.service";
import ItemList from "../components/ItemList";

export default function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getDashboardStats(), getItems()])
      .then(([s, items]) => {
        setStats(s);
        const list = Array.isArray(items) ? items : items.items || [];
        setRecent(list.slice(0, 3));
      })
      .catch((err) => setError(err.message));
  }, []);

  const values = stats || {};
  const formatStat = (val) => (stats ? val ?? 0 : "—");
  const cards = [
    { label: "Total reports", value: formatStat(values.totalReports ?? values.totalItems), icon: "▤", tone: "blue" },
    { label: "Lost items", value: formatStat(values.totalLostItems ?? values.totalLost), icon: "⌕", tone: "orange" },
    { label: "Found items", value: formatStat(values.totalFoundItems ?? values.totalFound), icon: "✓", tone: "green" },
    { label: "Open reports", value: formatStat(values.totalOpenReports ?? values.totalOpen), icon: "◷", tone: "purple" },
    { label: "Returned items", value: formatStat(values.totalReturnedItems ?? values.totalReturned), icon: "↗", tone: "teal" },
  ];

  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">YOUR CAMPUS, CONNECTED</span>
          <h1>Lost something?<br /><span>Let’s find it.</span></h1>
          <p>A little help from your campus community can bring your belongings back.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => onNavigate("Report Item")}>Report an item <span>→</span></button>
            <button className="secondary-btn" onClick={() => onNavigate("Browse Items")}>Browse reports</button>
          </div>
        </div>
        <div className="hero-illustration" aria-hidden="true">
          <div className="illustration-circle"><span className="magnifier">⌕</span><span className="floating-card card-one">✦</span><span className="floating-card card-two">✓</span></div>
          <span className="spark spark-one">✳</span><span className="spark spark-two">✦</span>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">AT A GLANCE</span><h2>Portal overview</h2></div><span className="live-label"><i /> Live statistics</span></div>
        {error && <div className="alert error">{error}</div>}
        <div className="stats-grid">
          {cards.map((card) => <div className="stat-card" key={card.label}><div className={`stat-icon ${card.tone}`}>{card.icon}</div><p>{card.label}</p><strong>{card.value}</strong></div>)}
        </div>
      </section>

      <section className="section-block recent-section">
        <div className="section-heading"><div><span className="eyebrow">COMMUNITY UPDATES</span><h2>Recently reported</h2></div><button className="text-btn" onClick={() => onNavigate("Browse Items")}>View all reports →</button></div>
        <ItemList items={recent} onView={(id) => onNavigate("Item Details", id)} />
      </section>
    </>
  );
}