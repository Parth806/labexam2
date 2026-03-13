import React from "react";

function Notification({ id, title, message, type, removeNotification }) {

  const colors = {
    success: "bg-green-500",
    warning: "bg-yellow-500",
    error: "bg-red-500"
  };

  return (
    <div className={`p-4 rounded-lg shadow-lg text-white flex justify-between items-start transition transform hover:scale-105 ${colors[type]}`}>
      
      <div>
        <h3 className="font-bold">{title}</h3>
        <p className="text-sm">{message}</p>
      </div>

      <button
        onClick={() => removeNotification(id)}
        className="ml-4 text-white font-bold hover:text-gray-200"
      >
        ✕
      </button>

    </div>
  );
}

export default Notification;