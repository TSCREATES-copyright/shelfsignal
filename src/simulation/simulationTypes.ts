import { InventoryItem } from "../types/inventory";
import { ForecastResult } from "../types/forecasts";

export interface SimulationScenario {
  id: string;
  name: string;
  baseItem: InventoryItem;
  modifiedItem: InventoryItem;
  householdSize: number;
  originalHouseholdSize?: number;
}

export interface SimulationOutcome {
  scenarioId: string;
  originalForecast: ForecastResult;
  simulatedForecast: ForecastResult;
  daysDelta: number;
  urgencyDelta: number;
  scoreDelta: number;
  keyGains: string[];
  keyRisks: string[];
  recommendedAction: string;
}
