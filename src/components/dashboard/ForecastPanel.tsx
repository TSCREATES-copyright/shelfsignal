import React from "react";
import { useAppState } from "../../state/appStore";
import { Badge } from "../ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { ShoppingCart, AlertCircle } from "lucide-react";
import { ForecastResult } from "../../types/forecasts";

export function ForecastPanel() {
  const { state } = useAppState();

  const sortedForecasts = (Object.values(state.forecasts) as ForecastResult[]).sort((a, b) => b.urgencyScore - a.urgencyScore);

  const buyNow = sortedForecasts.filter((f) => f.shoppingBucket === "Buy Now");
  const soon = sortedForecasts.filter((f) => f.shoppingBucket === "Soon");
  const later = sortedForecasts.filter((f) => f.shoppingBucket === "Later");

  const renderList = (title: string, items: ForecastResult[], icon: React.ReactNode, emptyMsg: string) => (
    <div className="mb-6 last:mb-0">
      <h4 className="flex items-center font-semibold text-gray-900 mb-3 space-x-2">
        {icon}
        <span>{title}</span>
        <Badge variant="default">{items.length}</Badge>
      </h4>
      {items.length === 0 ? (
        <p className="text-sm text-gray-500 italic">{emptyMsg}</p>
      ) : (
        <ul className="space-y-2">
          {items.map((f) => {
            const item = state.items.find((i) => i.id === f.itemId);
            if (!item) return null;
            return (
              <li key={f.itemId} className="flex items-center justify-between p-3 bg-white border rounded-md shadow-sm">
                <div>
                  <div className="font-medium text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {f.daysRemaining} days left • Depletes {f.estimatedDepletionDate}
                  </div>
                </div>
                <Badge variant={f.urgencyLabel === "critical" ? "critical" : f.urgencyLabel === "high" ? "high" : f.urgencyLabel === "medium" ? "medium" : "low"}>
                  {f.urgencyLabel}
                </Badge>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );

  return (
    <Card className="w-full bg-gray-50/50">
      <CardHeader>
        <CardTitle>Restock Priority</CardTitle>
      </CardHeader>
      <CardContent>
        {renderList("Buy Now", buyNow, <AlertCircle className="w-4 h-4 text-red-500" />, "Nothing urgent right now.")}
        {renderList("Soon", soon, <ShoppingCart className="w-4 h-4 text-orange-500" />, "No upcoming restocks.")}
        {renderList("Later", later, <ShoppingCart className="w-4 h-4 text-gray-400" />, "All good.")}
      </CardContent>
    </Card>
  );
}
