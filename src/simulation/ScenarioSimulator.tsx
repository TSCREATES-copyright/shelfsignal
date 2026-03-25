import React, { useState, useEffect } from "react";
import { useAppState } from "../state/appStore";
import { InventoryItem } from "../types/inventory";
import { SimulationScenario, SimulationOutcome } from "./simulationTypes";
import { SimulationEngine } from "./simulationEngine";
import { X, Activity, ArrowRight, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export function ScenarioSimulator({ onClose }: { onClose: () => void }) {
  const { state } = useAppState();
  const [selectedItemId, setSelectedItemId] = useState<string>("");
  const [modifiedItem, setModifiedItem] = useState<InventoryItem | null>(null);
  const [outcome, setOutcome] = useState<SimulationOutcome | null>(null);

  const activeProfile = state.profiles.find(p => p.id === state.activeProfileId);
  const [simulatedHouseholdSize, setSimulatedHouseholdSize] = useState<number>(activeProfile?.householdSize || 1);

  useEffect(() => {
    if (selectedItemId) {
      const item = state.items.find(i => i.id === selectedItemId);
      if (item) {
        setModifiedItem({ ...item });
      }
    } else {
      setModifiedItem(null);
      setOutcome(null);
    }
  }, [selectedItemId, state.items]);

  useEffect(() => {
    if (selectedItemId && modifiedItem) {
      const baseItem = state.items.find(i => i.id === selectedItemId);
      if (baseItem) {
        const scenario: SimulationScenario = {
          id: "temp-scenario",
          name: "Live Simulation",
          baseItem,
          modifiedItem,
          householdSize: simulatedHouseholdSize,
          originalHouseholdSize: activeProfile?.householdSize || 1
        };
        setOutcome(SimulationEngine.runScenario(scenario));
      }
    }
  }, [modifiedItem, selectedItemId, simulatedHouseholdSize, state.items, activeProfile?.householdSize]);

  const handleModification = (field: keyof InventoryItem, value: any) => {
    if (modifiedItem) {
      setModifiedItem({ ...modifiedItem, [field]: value });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b bg-slate-900 text-white">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-teal-400" />
            <h2 className="text-lg font-semibold">Household Scenario Simulator</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Controls */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Item to Simulate</label>
              <select 
                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-teal-500 focus:border-teal-500"
                value={selectedItemId}
                onChange={(e) => setSelectedItemId(e.target.value)}
              >
                <option value="">-- Choose an item --</option>
                {state.items.map(item => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>

            {modifiedItem && (
              <div className="space-y-4 bg-gray-50 p-4 rounded-xl border">
                <h3 className="font-semibold text-gray-900 border-b pb-2">Adjust Parameters</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity on Hand</label>
                  <Input 
                    type="number" 
                    min="0" 
                    step="0.1"
                    value={modifiedItem.quantityOnHand} 
                    onChange={(e) => handleModification("quantityOnHand", parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Usage Rate (per day)</label>
                  <Input 
                    type="number" 
                    min="0.01" 
                    step="0.01"
                    value={modifiedItem.usageRate} 
                    onChange={(e) => handleModification("usageRate", parseFloat(e.target.value) || 0.1)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reorder Threshold (days)</label>
                  <Input 
                    type="number" 
                    min="1" 
                    step="1"
                    value={modifiedItem.reorderThreshold} 
                    onChange={(e) => handleModification("reorderThreshold", parseInt(e.target.value) || 1)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Household Size</label>
                  <Input 
                    type="number" 
                    min="1" 
                    step="1"
                    value={simulatedHouseholdSize} 
                    onChange={(e) => setSimulatedHouseholdSize(parseInt(e.target.value) || 1)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Criticality</label>
                  <select 
                    className="w-full border rounded-md px-3 py-2 text-sm focus:ring-teal-500 focus:border-teal-500"
                    value={modifiedItem.criticality}
                    onChange={(e) => handleModification("criticality", e.target.value)}
                  >
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="essential">Essential</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Outcomes */}
          <div className="bg-slate-50 rounded-xl p-6 border flex flex-col">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Activity className="w-4 h-4 mr-2 text-teal-600" />
              Simulation Outcome
            </h3>

            {!outcome ? (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm italic">
                Select an item to see simulation results.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-white p-3 rounded-lg border shadow-sm">
                    <div className="text-xs text-gray-500 mb-1">Days Left</div>
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-lg text-gray-400 line-through">{outcome.originalForecast.daysRemaining}</span>
                      <ArrowRight className="w-4 h-4 text-gray-300" />
                      <span className={`text-xl font-bold ${outcome.daysDelta > 0 ? 'text-teal-600' : outcome.daysDelta < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                        {outcome.simulatedForecast.daysRemaining}
                      </span>
                    </div>
                  </div>
                  
                  <div className="bg-white p-3 rounded-lg border shadow-sm">
                    <div className="text-xs text-gray-500 mb-1">Urgency Score</div>
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-lg text-gray-400 line-through">{outcome.originalForecast.urgencyScore}</span>
                      <ArrowRight className="w-4 h-4 text-gray-300" />
                      <span className={`text-xl font-bold ${outcome.scoreDelta < 0 ? 'text-teal-600' : outcome.scoreDelta > 0 ? 'text-red-600' : 'text-gray-900'}`}>
                        {outcome.simulatedForecast.urgencyScore}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border shadow-sm">
                    <div className="text-xs text-gray-500 mb-1">Bucket</div>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-sm text-gray-400 line-through">{outcome.originalForecast.shoppingBucket}</span>
                      <ArrowRight className="w-3 h-3 text-gray-300" />
                      <span className="text-sm font-bold text-gray-900">
                        {outcome.simulatedForecast.shoppingBucket}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {outcome.keyGains.length > 0 && (
                    <div className="bg-teal-50 border border-teal-100 rounded-lg p-3">
                      <h4 className="text-xs font-bold text-teal-800 uppercase tracking-wider mb-2 flex items-center">
                        <TrendingDown className="w-3 h-3 mr-1" /> Key Gains
                      </h4>
                      <ul className="text-sm text-teal-700 space-y-1">
                        {outcome.keyGains.map((gain, i) => <li key={i}>• {gain}</li>)}
                      </ul>
                    </div>
                  )}

                  {outcome.keyRisks.length > 0 && (
                    <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                      <h4 className="text-xs font-bold text-red-800 uppercase tracking-wider mb-2 flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1" /> Key Risks
                      </h4>
                      <ul className="text-sm text-red-700 space-y-1">
                        {outcome.keyRisks.map((risk, i) => <li key={i}>• {risk}</li>)}
                      </ul>
                    </div>
                  )}

                  {outcome.keyGains.length === 0 && outcome.keyRisks.length === 0 && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center text-sm text-gray-500">
                      <Minus className="w-4 h-4 mx-auto mb-1" />
                      No significant changes detected.
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Recommendation</h4>
                  <p className="text-sm text-gray-600">{outcome.recommendedAction}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="p-4 border-t bg-gray-50 flex justify-end">
          <Button variant="outline" onClick={onClose}>Close Simulator</Button>
        </div>
      </div>
    </div>
  );
}
