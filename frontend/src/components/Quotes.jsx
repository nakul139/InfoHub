import React, { useState } from "react";

export default function Quotes() {
  const [state, setState] = useState({
    loading: false,
    data: null,
    error: null,
  });
  async function getQuote() {
    setState({ loading: true, data: null, error: null });
    try {
      const res = await fetch("/api/quote");
      if (!res.ok) throw new Error(await res.text());
      const json = await res.json();
      setState({ loading: false, data: json, error: null });
    } catch (err) {
      setState({ loading: false, data: null, error: err.message });
    }
  }
  return (
    <div>
      <button
        onClick={getQuote}
        className="px-4 py-2 bg-sky-600 text-white rounded"
      >
        New Quote
      </button>
      <div className="mt-4">
        {state.loading && <div className="loading">Loading...</div>}
        {state.error && <div className="error">{state.error}</div>}
        {state.data && (
          <blockquote className="italic">
            "{state.data.text}" — {state.data.author || "Unknown"}
          </blockquote>
        )}
      </div>
    </div>
  );
}
