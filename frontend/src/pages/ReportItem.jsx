import ItemForm from "../components/ItemForm";

export default function ReportItem({ onSuccess }) {
  return (
    <section className="page-wrap">
      <div className="page-intro"><span className="eyebrow">HELP YOUR COMMUNITY</span><h1>Report an item</h1><p>Share a few details so the right person can find their way back to it.</p></div>
      <div className="form-heading"><div className="form-heading-icon">＋</div><div><h2>Item information</h2><p>Fields marked with * are required.</p></div></div>
      <ItemForm onSuccess={onSuccess} />
    </section>
  );
}