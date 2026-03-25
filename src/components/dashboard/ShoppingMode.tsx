import React, { useState } from "react";
import { useAppState } from "../../state/appStore";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { CheckCircle2, Circle, ArrowLeft } from "lucide-react";
import { Button } from "../ui/Button";
import { ForecastResult } from "../../types/forecasts";

export function ShoppingMode({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useAppState();
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const sortedForecasts = (Object.values(state.forecasts) as ForecastResult[])
    .filter((f) => f.shoppingBucket === "Buy Now" || f.shoppingBucket === "Soon")
    .sort((a, b) => a.urgencyScore - b.urgencyScore);

  const handleToggle = (itemId: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(itemId)) {
      newChecked.delete(itemId);
    } else {
      newChecked.add(itemId);
    }
    setCheckedItems(newChecked);
  };

  const handleCompleteShopping = () => {
    if (checkedItems.size === 0) {
      onClose();
      return;
    }

    // Update quantities for checked items
    checkedItems.forEach((itemId) => {
      const item = state.items.find((i) => i.id === itemId);
      if (item) {
        // Assume they bought enough to get out of the danger zone, 
        // ideally we'd ask how much they bought, but for MVP let's just add 1 unit or reset to a safe level.
        // A simple approach: double the reorder threshold or add 1 if threshold is 0.
        const newQuantity = item.quantityOnHand + Math.max(item.reorderThreshold * 2, 1);
        dispatch({
          type: "UPDATE_ITEM",
          item: { ...item, quantityOnHand: newQuantity, updatedAt: Date.now() },
        });
      }
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      <header className="bg-teal-600 text-white p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-2">
          <button onClick={onClose} className="p-1 hover:bg-teal-700 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">Shopping List</h1>
        </div>
        <div className="text-sm font-medium bg-teal-700 px-3 py-1 rounded-full">
          {checkedItems.size} / {sortedForecasts.length}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50">
        <div className="max-w-2xl mx-auto space-y-4">
          {sortedForecasts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>Your shopping list is empty. Everything looks good!</p>
            </div>
          ) : (
            sortedForecasts.map((f) => {
              const item = state.items.find((i) => i.id === f.itemId);
              if (!item) return null;
              
              const isChecked = checkedItems.has(item.id);

              return (
                <div
                  key={item.id}
                  onClick={() => handleToggle(item.id)}
                  className={`flex items-center p-4 rounded-xl border cursor-pointer transition-all ${
                    isChecked ? "bg-teal-50 border-teal-200 opacity-75" : "bg-white border-gray-200 shadow-sm hover:border-teal-300"
                  }`}
                >
                  <div className="flex-shrink-0 mr-4">
                    {isChecked ? (
                      <CheckCircle2 className="w-6 h-6 text-teal-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-medium ${isChecked ? "text-teal-900 line-through" : "text-gray-900"}`}>
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {f.shoppingBucket} • {f.daysRemaining} days left
                    </p>
                  </div>
                  <div className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    Qty: {item.quantityOnHand} {item.unit}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

      <footer className="bg-white border-t p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-2xl mx-auto flex justify-end space-x-4">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={handleCompleteShopping} disabled={sortedForecasts.length > 0 && checkedItems.size === 0}>
            {checkedItems.size > 0 ? `Complete & Restock (${checkedItems.size})` : "Done"}
          </Button>
        </div>
      </footer>
    </div>
  );
}
