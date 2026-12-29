import { useEffect, useState } from "react";
import StatusBadge from "../components/StatusBadge";
import { deleteItem, getItem, updateItem } from "../services/item.service";

export default function ItemDetails({ itemId, onBack, onDeleted }) {
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setItem(null);
    setError("");
    setSuccess("");
    if (!itemId) {
      setError("No item report selected.");
      return;
    }
    getItem(itemId)
      .then((data) => setItem(data.item || data))
      .catch((err) => setError(err.message));
  }, [itemId]);

  async function changeStatus(status) {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const data = await updateItem(itemId, { status });
      setItem(data.item || data);
      setSuccess(`Status updated to ${status}.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this report?")) return;
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await deleteItem(itemId);
      onDeleted?.();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  if (error && !item) {
    return (
      <section className="page-wrap">
        <button className="text-btn" onClick={onBack}>← Back to reports</button>
        <div className="alert error">{error}</div>
      </section>
    );
  }
  if (!item) return <section className="page-wrap"><p>Loading item details...</p></section>;

  const fields = [
    ["Report type", item.reportType],
    ["Category", item.category],
    ["Location", item.location],
    ["Report date", item.reportDate ? new Date(item.reportDate).toLocaleDateString() : "—"],
    ["Student name", item.studentName],
    ["Roll number", item.rollNumber],
    ["Contact email", item.contactEmail],
  ];

  return (
    <section className="page-wrap details-wrap">
      <button className="back-link" onClick={onBack}>← Back to all reports</button>
      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      <article className="details-card">
        <div className="details-top">
          <span className={`type-pill ${item.reportType?.toLowerCase()}`}>{item.reportType}</span>
          <StatusBadge status={item.status} />
        </div>
        <span className="eyebrow">ITEM REPORT</span>
        <h1>{item.itemName}</h1>
        <p className="details-description">{item.description}</p>
        <div className="details-grid">
          {fields.map(([label, value]) => (
            <div className="detail-field" key={label}>
              <span>{label}</span>
              <strong>{value || "—"}</strong>
            </div>
          ))}
        </div>
        <div className="status-controls">
          <div>
            <h3>Update report status</h3>
            <p>Choose the latest status for this item.</p>
          </div>
          <div className="status-buttons">
            <button disabled={loading || item.status === "Claimed"} className="secondary-btn" onClick={() => changeStatus("Claimed")}>Mark claimed</button>
            <button disabled={loading || item.status === "Returned"} className="primary-btn" onClick={() => changeStatus("Returned")}>Mark returned</button>
            <button disabled={loading} className="danger-btn" onClick={handleDelete}>Delete</button>
          </div>
        </div>
      </article>
    </section>
  );
}