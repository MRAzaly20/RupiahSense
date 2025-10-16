import { create } from "zustand";
import { Alert } from "@/types";

interface AlertStore {
  alerts: Alert[];
  unreadCount: number;
  addAlert: (alert: Alert) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAlerts: () => void;
}

export const useAlertStore = create<AlertStore>((set, get) => ({
  alerts: [],
  unreadCount: 0,
  
  addAlert: (alert) => {
    set((state) => {
      const newAlerts = [alert, ...state.alerts].slice(0, 50);
      const unread = newAlerts.filter((a) => !a.read).length;
      return { alerts: newAlerts, unreadCount: unread };
    });
  },
  
  markAsRead: (id) => {
    set((state) => {
      const newAlerts = state.alerts.map((alert) =>
        alert.id === id ? { ...alert, read: true } : alert
      );
      const unread = newAlerts.filter((a) => !a.read).length;
      return { alerts: newAlerts, unreadCount: unread };
    });
  },
  
  markAllAsRead: () => {
    set((state) => ({
      alerts: state.alerts.map((alert) => ({ ...alert, read: true })),
      unreadCount: 0,
    }));
  },
  
  clearAlerts: () => {
    set({ alerts: [], unreadCount: 0 });
  },
}));
