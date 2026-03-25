export type ForecastResult = {
  itemId: string;
  daysRemaining: number;
  estimatedDepletionDate: string;
  urgencyScore: number;
  urgencyLabel: "low" | "medium" | "high" | "critical";
  restockNeeded: boolean;
  bundleId?: string;
  shoppingBucket: string;
  flags: string[];
};
