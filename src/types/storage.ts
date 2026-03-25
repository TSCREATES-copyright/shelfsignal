export type HouseholdProfile = {
  id: string;
  name: string;
  householdSize: number;
  defaultCriticalCategories: string[];
  defaultThresholds: Record<string, number>;
  createdAt: number;
  updatedAt: number;
};
