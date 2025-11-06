import React, { useState } from "react";

export default function Converter() {
  const [amount, setAmount] = useState(100);
  const [to, setTo] = useState("USD");
  const [state, setState] = useState({
    loading: false,
    data: null,
    error: null,
  });

  async function convert() {
    setState({ loading: true, data: null, error: null });
    try {
      const res = await fetch(`/api/convert?amount=${amount}&to=${to}`);
      if (!res.ok) throw new Error(await res.text());
      const json = await res.json();
      setState({ loading: false, data: json, error: null });
    } catch (err) {
      setState({ loading: false, data: null, error: err.message });
    }
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded w-32"
        />
        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border p-2 rounded"
        >
          <option>USD</option>
          <option>EUR</option>
        </select>
        <button
          onClick={convert}
          className="px-4 py-2 bg-sky-600 text-white rounded"
        >
          Convert
        </button>
      </div>
      <div className="mt-4">
        {state.loading && <div className="loading">Converting...</div>}
        {state.error && <div className="error">{state.error}</div>}
        {state.data && (
          <div>
            {state.amount} INR → {state.result} {state.to}
          </div>
        )}
      </div>
    </div>
  );
}
    