import { create } from "zustand";
import { AnalyticsData, TimePeriod } from "@/types";

interface AnalyticsStore {
  data: AnalyticsData | null;
  timePeriod: TimePeriod;
  setData: (data: AnalyticsData) => void;
  setTimePeriod: (period: TimePeriod) => void;
}

export const useAnalyticsStore = create<AnalyticsStore>((set) => ({
  data: null,
  timePeriod: "24h",
  
  setData: (data) => {
    set({ data });
  },
  
  setTimePeriod: (period) => {
    set({ timePeriod: period });
  },
}));
