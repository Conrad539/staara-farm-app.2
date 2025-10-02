import React from "react";
import KpiCard from "./components/KpiCard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">Staara Farm Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard title="Total Goats" value="320" color="green" />
        <KpiCard title="Monthly Sales" value="KSh 150,000" color="blue" />
        <KpiCard title="Expenses" value="KSh 75,000" color="red" />
      </div>
    </div>
  );
}

export default App;