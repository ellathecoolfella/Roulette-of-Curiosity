import { useCallback, useEffect, useState } from "react";
import bundledQuestions from "../data/questions.json";
import { QUESTIONS_URL, FETCH_TIMEOUT_MS } from "../config";

// Fetches questions.json from QUESTIONS_URL (see config.js) so that edits
// you make after distributing the app show up for everyone -- without a
// rebuild. If QUESTIONS_URL is empty, unreachable, or returns something
// that isn't valid { "Category": [...] } data, this falls back to the copy
// bundled at build time (data/questions.json), so the app still works
// offline or before you've set up hosting.

function isValidShape(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  return Object.values(data).every(
    (v) => Array.isArray(v) && v.every((q) => typeof q === "string")
  );
}

async function fetchWithTimeout(url, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export function useQuestions() {
  const [questions, setQuestions] = useState(bundledQuestions);
  const [source, setSource] = useState("bundled"); // "bundled" | "live"
  const [loading, setLoading] = useState(!!QUESTIONS_URL);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!QUESTIONS_URL) {
      // Nothing configured yet -- just use the bundled copy silently.
      setQuestions(bundledQuestions);
      setSource("bundled");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWithTimeout(QUESTIONS_URL, FETCH_TIMEOUT_MS);
      if (!isValidShape(data)) {
        throw new Error("Fetched questions.json has an unexpected shape");
      }
      setQuestions(data);
      setSource("live");
    } catch (e) {
      // Fall back to whatever was bundled at build time so the app still
      // works offline / if the hosted file is temporarily unreachable.
      setQuestions(bundledQuestions);
      setSource("bundled");
      setError(e.message || String(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { questions, source, loading, error, refresh: load };
}
