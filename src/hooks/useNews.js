import { useEffect, useState } from "react";
import { NEWS_SHEET_CSV_URL } from "../config";
import { fetchNews, readCache } from "../lib/news";

// Gives every component the same news: { items, status }
// status: "unconfigured" | "loading" | "ready" | "error"
export default function useNews() {
  const [state, setState] = useState(() => {
    if (!NEWS_SHEET_CSV_URL) return { items: [], status: "unconfigured" };
    const cached = readCache();
    return cached.length ? { items: cached, status: "ready" } : { items: [], status: "loading" };
  });

  useEffect(() => {
    if (!NEWS_SHEET_CSV_URL) return;
    let alive = true;
    fetchNews()
      .then((items) => alive && setState({ items, status: "ready" }))
      .catch(() => alive && setState((s) => (s.status === "ready" ? s : { items: [], status: "error" })));
    return () => {
      alive = false;
    };
  }, []);

  return state;
}