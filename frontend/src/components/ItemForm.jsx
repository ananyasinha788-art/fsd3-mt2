import { useState } from "react";
import { createItem } from "../services/item.service";

function getInitialForm() {
  return {
    itemName: "",
    description: "",
    reportType: "Lost",
    category: "Electronics",
    location: "",
    reportDate: new Date().toISOString().slice(0, 10),
    studentName: "",
    rollNumber: "",
    contactEmail: "",
    status: "Open",
  };
}

export default function ItemForm({ onSuccess }) {
  const [form, setForm] = useState(getInitialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createItem({
        ...form,
        itemName: form.itemName.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        studentName: form.studentName.trim(),
        rollNumber: form.rollNumber.trim(),
        contactEmail: form.contactEmail.trim(),
        status: "Open",
      });
      setForm(getInitialForm());
      onSuccess?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {error && <div className="alert error">{error}</div>}
      <div className="form-grid">
        <label>Item name *<input name="itemName" value={form.itemName} onChange={handleChange} placeholder="e.g. Black wallet" required /></label>
        <label>Report type *<select name="reportType" value={form.reportType} onChange={handleChange}><option>Lost</option><option>Found</option></select></label>
        <label>Category *<select name="category" value={form.category} onChange={handleChange}>{["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Location *<input name="location" value={form.location} onChange={handleChange} placeholder="Where was it lost/found?" required /></label>
        <label>Report date *<input type="date" name="reportDate" value={form.reportDate} onChange={handleChange} required /></label>
        <label>Your name *<input name="studentName" value={form.studentName} onChange={handleChange} placeholder="Student name" required /></label>
        <label>Roll number *<input name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="e.g. 23CSE001" required /></label>
        <label>Contact email *<input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange} placeholder="you@example.com" required /></label>
        <label className="full-width">Description *<textarea name="description" value={form.description} onChange={handleChange} placeholder="Add colour, brand, identifying marks or other details..." rows="4" required /></label>
      </div>
      <div className="form-actions">
        <p className="form-note">New reports are automatically marked as <strong>Open</strong>.</p>
        <button className="primary-btn" disabled={loading}>{loading ? "Submitting..." : "Submit report →"}</button>
      </div>
    </form>
  );
}