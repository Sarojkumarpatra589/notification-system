import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css'

function App() {
  const [notifications, setNotifications] = useState([]);

  // Add notification
  const addNotification = () => {
    const id = Date.now();

    const newNotification = {
      id,
      message: "New system alert received!",
      read: false,
    };

    setNotifications((prev) => [...prev, newNotification]);

    // Auto remove after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  // Remove notification
  const removeNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id)
    );
  };

  // Unread count (derived state)
  const unreadCount = notifications.filter(
    (n) => n.read === false
  ).length;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="bi bi-bell-fill me-2"></i>
                Notifications
              </h5>
              <span className="badge bg-danger">
                {unreadCount} Unread
              </span>
            </div>

            <div className="card-body">
              <button
                className="btn btn-primary w-100 mb-3"
                onClick={addNotification}
              >
                <i className="bi bi-plus-circle me-1"></i>
                Add Notification
              </button>

              {notifications.length === 0 && (
                <p className="text-center text-muted">
                  No notifications
                </p>
              )}

              <ul className="list-group">
                {notifications.map((notification) => (
                  <li
                    key={notification.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <span>
                      <i className="bi bi-info-circle-fill text-primary me-2"></i>
                      {notification.message}
                    </span>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeNotification(notification.id)}
                    >
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-footer text-center text-muted">
              Auto-dismiss after 5 seconds
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
