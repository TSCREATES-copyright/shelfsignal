import React from "react";
import { useAppState } from "../../state/appStore";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Package } from "lucide-react";
import { ForecastResult } from "../../types/forecasts";

export function BundleSuggestions() {
  const { state } = useAppState();

  // Simple bundling: group items that are "Buy Now" or "Soon" by category
  const urgentItems = (Object.values(state.forecasts) as ForecastResult[]).filter((f) => f.shoppingBucket === "Buy Now" || f.shoppingBucket === "Soon");
  
  const bundles: Record<string, typeof urgentItems> = {};
  urgentItems.forEach((f) => {
    const item = state.items.find((i) => i.id === f.itemId);
    if (item) {
      if (!bundles[item.categoryId]) bundles[item.categoryId] = [];
      bundles[item.categoryId].push(f);
    }
  });

  const activeBundles = Object.entries(bundles).filter(([_, items]) => items.length > 1);

  if (activeBundles.length === 0) return null;

  return (
    <Card className="w-full bg-teal-50/30 border-teal-100">
      <CardHeader>
        <CardTitle className="flex items-center text-teal-800">
          <Package className="w-5 h-5 mr-2" />
          Smart Bundles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activeBundles.map(([category, items]) => (
            <div key={category} className="bg-white p-4 rounded-lg border border-teal-100 shadow-sm">
              <h5 className="font-semibold text-teal-900 capitalize mb-2">{category} Run</h5>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {items.map((f) => {
                  const item = state.items.find((i) => i.id === f.itemId);
                  return <li key={f.itemId}>{item?.name} ({f.daysRemaining} days left)</li>;
                })}
              </ul>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
