"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children, initialMessage = "" }) {
  const [notification, setNotification] = useState(initialMessage);
  const notify = useCallback((message) => setNotification(message), []);
  useEffect(() => {
    if (!notification) return;
    const timeout = window.setTimeout(() => setNotification(""), 4500);
    return () => window.clearTimeout(timeout);
  }, [notification]);
  return <NotificationContext.Provider value={{ notify }}>
    {notification && <div className="notification" role="status" data-testid="notification">{notification}</div>}
    {children}
  </NotificationContext.Provider>;
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification must be used inside NotificationProvider");
  return context;
}
