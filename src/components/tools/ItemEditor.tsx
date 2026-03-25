import React, { useState, useEffect } from "react";
import { useAppState } from "../../state/appStore";
import { InventoryItem } from "../../types/inventory";
import { generateId } from "../../utils/id";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";

export function ItemEditor({ editItem, onCancel }: { editItem?: InventoryItem | null; onCancel?: () => void }) {
  const { dispatch } = useAppState();
  
  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    name: "",
    categoryId: "groceries",
    quantityOnHand: 1,
    unit: "count",
    usageRate: 0.1, // e.g., 0.1 per day
    reorderThreshold: 3, // days
    criticality: "normal",
    shelfLifeType: "durable",
  });

  useEffect(() => {
    if (editItem) {
      setFormData(editItem);
    } else {
      setFormData({
        name: "",
        categoryId: "groceries",
        quantityOnHand: 1,
        unit: "count",
        usageRate: 0.1,
        reorderThreshold: 3,
        criticality: "normal",
        shelfLifeType: "durable",
      });
    }
  }, [editItem]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const item: InventoryItem = {
      ...(formData as InventoryItem),
      id: editItem ? editItem.id : generateId(),
      archived: false,
      createdAt: editItem ? editItem.createdAt : Date.now(),
      updatedAt: Date.now(),
    };

    if (editItem) {
      dispatch({ type: "UPDATE_ITEM", item });
      if (onCancel) onCancel();
    } else {
      dispatch({ type: "ADD_ITEM", item });
      setFormData({ ...formData, name: "", quantityOnHand: 1 }); // reset some fields
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{editItem ? "Edit Item" : "Add New Item"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Item Name</label>
              <Input name="name" value={formData.name} onChange={handleChange} placeholder="e.g., Toilet Paper" required />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Category</label>
              <Select name="categoryId" value={formData.categoryId} onChange={handleChange}>
                <option value="groceries">Groceries</option>
                <option value="cleaning">Cleaning</option>
                <option value="toiletries">Toiletries</option>
                <option value="pets">Pets</option>
                <option value="health">Health</option>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Quantity on Hand</label>
              <div className="flex space-x-2">
                <Input type="number" name="quantityOnHand" value={formData.quantityOnHand} onChange={handleChange} min="0" step="0.1" required />
                <Select name="unit" value={formData.unit} onChange={handleChange} className="w-24">
                  <option value="count">count</option>
                  <option value="oz">oz</option>
                  <option value="lb">lb</option>
                  <option value="pack">pack</option>
                </Select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Usage Rate (per day)</label>
              <Input type="number" name="usageRate" value={formData.usageRate} onChange={handleChange} min="0.01" step="0.01" required />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Reorder Threshold (days)</label>
              <Input type="number" name="reorderThreshold" value={formData.reorderThreshold} onChange={handleChange} min="0" step="1" required />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Criticality</label>
              <Select name="criticality" value={formData.criticality} onChange={handleChange}>
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="essential">Essential</option>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Shelf Life</label>
              <Select name="shelfLifeType" value={formData.shelfLifeType} onChange={handleChange}>
                <option value="durable">Durable</option>
                <option value="semi-perishable">Semi-Perishable</option>
                <option value="perishable">Perishable</option>
              </Select>
            </div>
          </div>
          <div className="flex space-x-2 pt-2">
            <Button type="submit">{editItem ? "Save Changes" : "Add Item"}</Button>
            {editItem && (
              <Button type="button" variant="ghost" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
