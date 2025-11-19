import React from "react";

const EstatsCard = ({ icon, label, value, color = "text-purple-600" }) => {
  return (
    <div className="bg-white p-4 rounded-xl text-center shadow-md">
      <div className={`mx-auto mb-2 ${color}`}>{icon}</div>
      <p className="text-xs text-gray-600 mb-1">{label}</p>
      <p className="font-bold text-gray-800">{value}</p>
    </div>
  );
};

export default EstatsCard;
