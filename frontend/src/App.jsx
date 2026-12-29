import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

const VALID_PAGES = new Set(["Dashboard", "Report Item", "Browse Items", "Item Details"]);

function readRouteFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get("page");
  return {
    page: VALID_PAGES.has(rawPage) ? rawPage : "Dashboard",
    itemId: params.get("id") || null,
  };
}

export default function App() {
  const [page, setPage] = useState(() => readRouteFromUrl().page);
  const [selectedItem, setSelectedItem] = useState(() => readRouteFromUrl().itemId);

  useEffect(() => {
    const onPopState = () => {
      const next = readRouteFromUrl();
      setPage(next.page);
      setSelectedItem(next.itemId);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function navigate(nextPage, itemId = null) {
    setPage(nextPage);
    setSelectedItem(itemId);
    const params = new URLSearchParams();
    params.set("page", nextPage);
    if (itemId) params.set("id", itemId);
    window.history.pushState({}, "", `?${params.toString()}`);
  }

  return (
    <div className="app-shell">
      <Navbar page={page} onNavigate={navigate} />
      <main className="main-content">
        {page === "Dashboard" && <Dashboard onNavigate={navigate} />}
        {page === "Report Item" && <ReportItem onSuccess={() => navigate("Browse Items")} />}
        {page === "Browse Items" && (
          <BrowseItems
            onView={(id) => navigate("Item Details", id)}
            onReport={() => navigate("Report Item")}
          />
        )}
        {page === "Item Details" && (
          <ItemDetails
            itemId={selectedItem}
            onBack={() => navigate("Browse Items")}
            onDeleted={() => navigate("Browse Items")}
          />
        )}
      </main>
      <footer className="site-footer">
        <span>Campus Lost &amp; Found Portal</span>
        <span>Developed by Ananya Sinha | Roll No.: 2500320100190</span>
      </footer>
    </div>
  );
}