import React, { useState } from "react";
import Notification from "./Notification";

function App() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Success", message: "Data saved successfully!", type: "success" },
    { id: 2, title: "Warning", message: "Your session will expire soon.", type: "warning" },
    { id: 3, title: "Error", message: "Something went wrong.", type: "error" }
  ]);

  const removeNotification = (id) => {
    setNotifications(notifications.filter((note) => note.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-96 space-y-4">
        {notifications.map((note) => (
          <Notification
            key={note.id}
            id={note.id}
            title={note.title}
            message={note.message}
            type={note.type}
            removeNotification={removeNotification}
          />
        ))}
      </div>
    </div>
  );
}

export default App;