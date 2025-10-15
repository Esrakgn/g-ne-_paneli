
export type PanelType = "Polikristalin" | "Monokristalin" | "PERC" | "TOPCon" | "Bifacial" | "Hibrid" | "İnce Film" | "CIGS";

export interface UserInput {
  sehir: string;
  panelTipi: PanelType;
  alan: number;
  verimlilik: number;
}

export interface User {
  name: string;
  email: string;
  joinDate: string;
}

export interface PanelInfo {
  verimlilik: number;
  fiyat: number;
}

export type PanelDataMap = Record<PanelType, PanelInfo>;

export interface CalculationResults {
  dailyEnergyKwh: number;
  yearlyEnergyKwh: number;
  carbonSavingsKg: number;
  totalCost: number;
  yearlySavingsTl: number;
  yearlySunshineHours: number;
}

export interface Coordinates {
  lat: number;
  lon: number;
}
