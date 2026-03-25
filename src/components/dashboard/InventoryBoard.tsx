import React, { useState } from "react";
import { useAppState } from "../../state/appStore";
import { InventoryItem } from "../../types/inventory";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Plus, Minus, Edit2, Trash2, X } from "lucide-react";
import { useConfirmAction } from "../../hooks/useConfirmAction";
import { useToast } from "../../hooks/useToast";

function DeleteButton({ item, onDelete }: { item: InventoryItem; onDelete: (id: string) => void }) {
  const { isArmed, trigger, reset } = useConfirmAction(() => onDelete(item.id), 4000);

  return (
    <Button 
      variant={isArmed ? "danger" : "ghost"} 
      className={`p-2 h-auto transition-all ${isArmed ? "px-3" : ""}`} 
      onClick={trigger}
      onBlur={reset}
    >
      {isArmed ? (
        <span className="text-xs font-bold flex items-center">
          🗑️ Delete this item?
        </span>
      ) : (
        <Trash2 className="w-4 h-4 text-red-600" />
      )}
    </Button>
  );
}

export function InventoryBoard({ onEdit }: { onEdit: (item: InventoryItem) => void }) {
  const { state, dispatch } = useAppState();
  const toast = useToast();

  const handleAdjust = (item: InventoryItem, amount: number) => {
    const newQuantity = Math.max(0, item.quantityOnHand + amount);
    dispatch({ type: "UPDATE_ITEM", item: { ...item, quantityOnHand: newQuantity, updatedAt: Date.now() } });
  };

  const handleDelete = (id: string) => {
    dispatch({ type: "DELETE_ITEM", id });
    toast.success("Item deleted");
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Inventory Board</CardTitle>
      </CardHeader>
      <CardContent>
        {state.items.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No items tracked yet. Add an item to get started.
          </div>
        ) : (
          <div className="space-y-4">
            {state.items.map((item) => {
              const forecast = state.forecasts[item.id];
              return (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-gray-50">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <Badge variant={forecast?.urgencyLabel === "critical" ? "critical" : forecast?.urgencyLabel === "high" ? "high" : forecast?.urgencyLabel === "medium" ? "medium" : "low"}>
                        {forecast?.daysRemaining} days left
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-500 mt-1 capitalize">
                      {item.categoryId} • {item.quantityOnHand} {item.unit}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                    <div className="flex items-center border rounded-md bg-white">
                      <button onClick={() => handleAdjust(item, -1)} className="p-2 hover:bg-gray-100 text-gray-600"><Minus className="w-4 h-4" /></button>
                      <span className="px-3 text-sm font-medium min-w-[3rem] text-center">{item.quantityOnHand}</span>
                      <button onClick={() => handleAdjust(item, 1)} className="p-2 hover:bg-gray-100 text-gray-600"><Plus className="w-4 h-4" /></button>
                    </div>
                    <Button variant="ghost" className="p-2 h-auto" onClick={() => onEdit(item)}>
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </Button>
                    <DeleteButton item={item} onDelete={handleDelete} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
