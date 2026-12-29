import { useEffect, useMemo, useState } from "react";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

export default function BrowseItems({ onView, onReport }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    try {
      const data = await getItems();
      setItems(Array.isArray(data) ? data : data.items || []);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadItems(); }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter(item =>
      (!query || item.itemName?.toLowerCase().includes(query)) &&
      (type === "All" || item.reportType === type) &&
      (category === "All" || item.category === category)
    );
  }, [items, search, type, category]);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this report?")) return;
    try { await deleteItem(id); await loadItems(); }
    catch (err) { setError(err.message); }
  }

  return (
    <section className="page-wrap">
      <div className="page-title-row"><div className="page-intro"><span className="eyebrow">CAMPUS COMMUNITY</span><h1>Browse reports</h1><p>Search lost and found reports shared by students.</p></div><button className="primary-btn" onClick={onReport}>+ Report item</button></div>
      <div className="filter-panel">
        <label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by item name..." /></label>
        <label><span className="filter-label">Report type</span><select value={type} onChange={e => setType(e.target.value)}><option>All</option><option>Lost</option><option>Found</option></select></label>
        <label><span className="filter-label">Category</span><select value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map(x => <option key={x}>{x}</option>)}</select></label>
      </div>
      {error && <div className="alert error">{error}</div>}
      <div className="results-line">
        <strong>{loading ? "Loading..." : `${filtered.length} ${filtered.length === 1 ? "report" : "reports"}`}</strong>
        <span>Showing matching items</span>
      </div>
      {loading ? <p>Loading item reports...</p> : <ItemList items={filtered} onView={onView} onDelete={handleDelete} />}
    </section>
  );
}