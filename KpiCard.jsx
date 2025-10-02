import React from "react";

function KpiCard({ title, value, color }) {
  const bgColor = {
    green: "bg-green-500",
    blue: "bg-blue-500",
    red: "bg-red-500"
  }[color] || "bg-gray-500";

  return (
    <div className={`${bgColor} rounded-2xl shadow-md p-6 text-white flex flex-col items-start justify-center transition-transform transform hover:scale-105 cursor-pointer`}>
      <h2 className="text-lg font-medium">{title}</h2>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

export default KpiCard;