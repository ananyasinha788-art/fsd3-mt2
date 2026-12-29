const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || data.error || "Something went wrong. Please try again.");
  }
  return data;
}

export const getItems = () => request("/items");
export const getItem = (id) => request(`/items/${id}`);
export const createItem = (item) =>
  request("/items", { method: "POST", body: JSON.stringify(item) });
export const updateItem = (id, updates) =>
  request(`/items/${id}`, { method: "PUT", body: JSON.stringify(updates) });
export const deleteItem = (id) => request(`/items/${id}`, { method: "DELETE" });