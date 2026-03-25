import React, { useEffect } from "react";
import { ItemEditor } from "./tools/ItemEditor";
import { InventoryBoard } from "./dashboard/InventoryBoard";
import { ForecastPanel } from "./dashboard/ForecastPanel";
import { BundleSuggestions } from "./dashboard/BundleSuggestions";
import { SettingsModal } from "./tools/SettingsModal";
import { ProfileSelector } from "./tools/ProfileSelector";
import { ShoppingMode } from "./dashboard/ShoppingMode";
import { useAppState } from "../state/appStore";
import { InventoryItem } from "../types/inventory";
import { Package, Settings, Plus, ShoppingCart, Activity, HelpCircle } from "lucide-react";
import { Button } from "./ui/Button";
import { ToastDisplay } from "../systems/ToastDisplay";
import { ConfirmationModal } from "./ui/ConfirmationModal";
import { PremiumBadge } from "./ui/PremiumBadge";
import { useLicense } from "../hooks/useLicense";
import { useToast } from "../hooks/useToast";
import { useConfirmation } from "../hooks/useConfirmation";
import { PREMIUM_FEATURES, canAccessFeature } from "../systems/premiumFlags";
import { LicenseModel } from "../systems/LicenseModel";
import { ScenarioSimulator } from "../simulation/ScenarioSimulator";
import { Tutorial } from "../walkthrough/Tutorial";

export function AppShell() {
  const { state, dispatch } = useAppState();
  const { isPro } = useLicense();
  const toast = useToast();
  const { state: confirmState, acknowledge, confirm, cancel } = useConfirmation();
  
  const [editingItem, setEditingItem] = React.useState<InventoryItem | null>(null);
  const [isAdding, setIsAdding] = React.useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
  const [isShoppingMode, setIsShoppingMode] = React.useState(false);

  useEffect(() => {
    if (state.isLoaded && !state.settings.hasSeenTutorial) {
      dispatch({ type: "PUSH_MODAL", modal: "tutorial" });
    }
  }, [state.isLoaded, state.settings.hasSeenTutorial, dispatch]);

  const handleCloseTutorial = () => {
    dispatch({ type: "POP_MODAL" });
    if (!state.settings.hasSeenTutorial) {
      dispatch({ 
        type: "UPDATE_SETTINGS", 
        settings: { ...state.settings, hasSeenTutorial: true } 
      });
    }
  };

  const handleSimulatorClick = () => {
    if (!canAccessFeature(isPro, PREMIUM_FEATURES.SIMULATOR)) {
      toast.warning("Household Simulator is a Pro feature.");
      dispatch({ type: "PUSH_MODAL", modal: "license" });
      return;
    }
    dispatch({ type: "PUSH_MODAL", modal: "simulator" });
  };

  const handleHelpClick = () => {
    dispatch({ type: "PUSH_MODAL", modal: "tutorial" });
  };

  if (!state.isLoaded) return <div className="p-8 text-center">Loading ShelfSignal...</div>;

  if (isShoppingMode) {
    return (
      <>
        <ShoppingMode onClose={() => setIsShoppingMode(false)} />
        <ToastDisplay />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-teal-600 rounded-md flex items-center justify-center text-white font-bold">
              <Package className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">ShelfSignal</h1>
            {state.settings.isPro && <PremiumBadge />}
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <ProfileSelector />
            <Button variant="ghost" className="hidden md:flex" onClick={handleSimulatorClick}>
              <Activity className="w-4 h-4 mr-2" /> Simulator
            </Button>
            <Button variant="ghost" className="hidden sm:flex" onClick={() => { setIsAdding(true); setEditingItem(null); }}>
              <Plus className="w-4 h-4 mr-2" /> Add Item
            </Button>
            <Button variant="primary" className="hidden sm:flex bg-teal-600 hover:bg-teal-700 text-white" onClick={() => setIsShoppingMode(true)}>
              <ShoppingCart className="w-4 h-4 mr-2" /> Shop
            </Button>
            <Button variant="ghost" className="p-2" onClick={handleHelpClick}>
              <HelpCircle className="w-5 h-5 text-gray-500" />
            </Button>
            <Button variant="ghost" className="p-2" onClick={() => setIsSettingsOpen(true)}>
              <Settings className="w-5 h-5 text-gray-500" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left/Center Column: Input & Inventory */}
          <div className="lg:col-span-2 space-y-8">
            {(isAdding || editingItem) && (
              <ItemEditor 
                editItem={editingItem} 
                onCancel={() => { setEditingItem(null); setIsAdding(false); }} 
              />
            )}
            {!isAdding && !editingItem && state.items.length === 0 && (
              <div className="bg-white p-8 rounded-xl border border-dashed border-gray-300 text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome to ShelfSignal</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  Track your household essentials and never run out unexpectedly again. Add your first item to get started.
                </p>
                <Button onClick={() => setIsAdding(true)}>
                  <Plus className="w-4 h-4 mr-2" /> Add Your First Item
                </Button>
                <div className="mt-4">
                  <Button variant="ghost" onClick={handleHelpClick}>
                    <HelpCircle className="w-4 h-4 mr-2" /> View Tutorial
                  </Button>
                </div>
              </div>
            )}
            {state.items.length > 0 && (
              <InventoryBoard onEdit={(item) => { setEditingItem(item); setIsAdding(false); }} />
            )}
          </div>

          {/* Right Column: Forecast & Bundles */}
          <div className="space-y-8">
            <ForecastPanel />
            <BundleSuggestions />
          </div>
        </div>
      </main>
      
      {/* Mobile Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-4 sm:hidden z-20">
        <button 
          onClick={handleSimulatorClick}
          className="w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 transition-colors"
        >
          <Activity className="w-6 h-6" />
        </button>
        <button 
          onClick={() => setIsShoppingMode(true)}
          className="w-14 h-14 bg-teal-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-teal-700 transition-colors"
        >
          <ShoppingCart className="w-6 h-6" />
        </button>
        <button 
          onClick={() => { setIsAdding(true); setEditingItem(null); }}
          className="w-14 h-14 bg-gray-900 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {isSettingsOpen && <SettingsModal onClose={() => setIsSettingsOpen(false)} />}
      {state.modalStack.includes('license') && (
        <LicenseModel onClose={() => dispatch({ type: "POP_MODAL" })} />
      )}
      {state.modalStack.includes('simulator') && (
        <ScenarioSimulator onClose={() => dispatch({ type: "POP_MODAL" })} />
      )}
      {state.modalStack.includes('tutorial') && (
        <Tutorial onClose={handleCloseTutorial} />
      )}
      <ConfirmationModal 
        state={confirmState}
        onAcknowledge={acknowledge}
        onConfirm={confirm}
        onCancel={cancel}
      />
      <ToastDisplay />
    </div>
  );
}
