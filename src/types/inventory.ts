export type InventoryItem = {
  id: string;
  name: string;
  categoryId: string;
  quantityOnHand: number;
  unit: "count" | "oz" | "g" | "ml" | "lb" | "pack" | "other";
  usageRate: number; // units per day
  reorderThreshold: number;
  criticality: "low" | "normal" | "high" | "essential";
  shelfLifeType: "durable" | "semi-perishable" | "perishable";
  presetId?: string;
  notes?: string;
  archived: boolean;
  createdAt: number;
  updatedAt: number;
};
