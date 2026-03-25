import { InventoryItem } from "../types/inventory";
import { ForecastResult } from "../types/forecasts";

export class CoreEngine {
  static calculateForecast(item: InventoryItem, householdSize: number): ForecastResult {
    // 1. Depletion Calculation
    let householdMultiplier = 1;
    if (householdSize >= 6) householdMultiplier = 1.6;
    else if (householdSize >= 4) householdMultiplier = 1.3;
    else if (householdSize >= 2) householdMultiplier = 1.1;

    let shelfLifeModifier = 1;
    if (item.shelfLifeType === "perishable") shelfLifeModifier = 1.2;
    else if (item.shelfLifeType === "durable") shelfLifeModifier = 0.9;

    const effectiveUsageRate = item.usageRate * householdMultiplier * shelfLifeModifier;
    
    // Avoid division by zero
    const daysRemaining = effectiveUsageRate > 0 
      ? Math.max(0, item.quantityOnHand / effectiveUsageRate)
      : 999;

    const depletionDate = new Date();
    depletionDate.setDate(depletionDate.getDate() + Math.floor(daysRemaining));

    // 2. Urgency Scoring
    let score = 0;
    
    // Time left score (0-50 points)
    if (daysRemaining <= 0) score += 50;
    else if (daysRemaining <= 3) score += 40;
    else if (daysRemaining <= 7) score += 30;
    else if (daysRemaining <= 14) score += 15;
    else if (daysRemaining <= 30) score += 5;

    // Criticality score (0-30 points)
    if (item.criticality === "essential") score += 30;
    else if (item.criticality === "high") score += 20;
    else if (item.criticality === "normal") score += 10;

    // Threshold proximity (0-20 points)
    if (daysRemaining <= item.reorderThreshold) {
      score += 20;
    } else if (daysRemaining <= item.reorderThreshold + 3) {
      score += 10;
    }

    // Clamp score
    score = Math.min(100, Math.max(0, score));

    // 3. Urgency Label
    let urgencyLabel: "low" | "medium" | "high" | "critical" = "low";
    if (score >= 80) urgencyLabel = "critical";
    else if (score >= 60) urgencyLabel = "high";
    else if (score >= 30) urgencyLabel = "medium";

    // 4. Shopping Bucket
    let shoppingBucket = "Later";
    if (urgencyLabel === "critical" || urgencyLabel === "high") {
      shoppingBucket = "Buy Now";
    } else if (urgencyLabel === "medium") {
      shoppingBucket = "Soon";
    }

    const restockNeeded = daysRemaining <= item.reorderThreshold || urgencyLabel === "critical" || urgencyLabel === "high";

    const flags: string[] = [];
    if (daysRemaining <= 0) flags.push("Out of stock");
    if (item.shelfLifeType === "perishable" && daysRemaining > 14) flags.push("Check expiration");

    return {
      itemId: item.id,
      daysRemaining: Math.round(daysRemaining * 10) / 10,
      estimatedDepletionDate: depletionDate.toISOString().split("T")[0],
      urgencyScore: score,
      urgencyLabel,
      restockNeeded,
      shoppingBucket,
      flags,
    };
  }

  static processInventory(items: InventoryItem[], householdSize: number): ForecastResult[] {
    return items.map((item) => this.calculateForecast(item, householdSize));
  }
}
