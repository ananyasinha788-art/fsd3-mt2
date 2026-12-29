import StatusBadge from "./StatusBadge";

export default function ItemList({ items, onView, onDelete }) {
  if (!items.length) return <div className="empty-state"><div className="empty-icon">⌕</div><h3>No reports found</h3><p>Try changing your search or filters.</p></div>;
  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-top">
            <span className={`type-pill ${item.reportType?.toLowerCase()}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p className="item-description">{item.description}</p>
          <div className="item-meta"><span>⌖ {item.location}</span><span>▦ {item.category}</span></div>
          <div className="item-card-bottom">
            <span className="reported-by">Reported by {item.studentName}</span>
            <div className="card-actions">
              <button className="text-btn" onClick={() => onView(item._id)}>View details</button>
              {onDelete && <button className="delete-btn" onClick={() => onDelete(item._id)}>Delete</button>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}