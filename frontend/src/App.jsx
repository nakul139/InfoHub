import React, { useState } from "react";
import Nav from "./components/Nav";
import Weather from "./components/Weather";
import Converter from "./components/Converter";
import Quotes from "./components/Quotes";

export default function App() {
  const [tab, setTab] = useState("weather");
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-semibold mb-4">InfoHub</h1>
        <Nav active={tab} onChange={setTab} />
        <div className="mt-6">
          {tab === "weather" && <Weather />}
          {tab === "convert" && <Converter />}
          {tab === "quotes" && <Quotes />}
        </div>
      </div>
    </div>
  );
}
