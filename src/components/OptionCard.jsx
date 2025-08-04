import React from "react";

const OptionCard = ({ title, description, type }) => (
  <div className="border rounded-lg p-5 w-80 shadow hover:shadow-md transition-all cursor-pointer">
    <div className="text-blue-600 mb-2 text-2xl">📇</div>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm text-gray-600 mb-2">{description}</p>
    <span className={`text-xs font-medium px-2 py-1 rounded ${type === "recommended" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
      {type === "recommended" ? "Recommended" : "Alternative"}
    </span>
  </div>
);

export default OptionCard;
