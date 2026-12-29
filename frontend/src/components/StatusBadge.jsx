export default function StatusBadge({ status = "Open" }) {
  return <span className={`status-badge status-${status.toLowerCase()}`}>{status}</span>;
}