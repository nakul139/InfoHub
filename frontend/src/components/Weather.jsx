import React, { useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("Delhi");
  const [state, setState] = useState({
    loading: false,
    data: null,
    error: null,
  });

  async function fetchWeather() {
    setState({ loading: true, data: null, error: null });
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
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
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={fetchWeather}
          className="px-4 py-2 bg-sky-600 text-white rounded"
        >
          Get
        </button>
      </div>

      <div className="mt-4">
        {state.loading && <div className="loading">Loading...</div>}
        {state.error && <div className="error">{state.error}</div>}
        {state.data && (
          <div>
            <div className="font-semibold">{state.data.city}</div>
            <div>Temperature: {state.data.tempC} °C</div>
            <div>Condition: {state.data.condition}</div>
          </div>
        )}
      </div>
    </div>
  );
}
