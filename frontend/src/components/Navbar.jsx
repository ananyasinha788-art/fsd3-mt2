const links = ["Dashboard", "Report Item", "Browse Items"];

export default function Navbar({ page, onNavigate }) {
  return (
    <header className="navbar">
      <button className="brand" onClick={() => onNavigate("Dashboard")} aria-label="Go to dashboard">
        <span className="brand-mark">C</span>
        <span>Campus<span className="brand-accent">Find</span></span>
      </button>
      <nav className="nav-links">
        {links.map((link) => (
          <button
            key={link}
            className={`nav-link ${page === link ? "active" : ""}`}
            onClick={() => onNavigate(link)}
          >
            {link}
          </button>
        ))}
      </nav>
      <button className="nav-cta" onClick={() => onNavigate("Report Item")}>+ Report an item</button>
    </header>
  );
}