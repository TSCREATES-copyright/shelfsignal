import React, { useState } from "react";
import { useAppState } from "../../state/appStore";
import { Button } from "../ui/Button";
import { X, CheckCircle2, Download, Upload, Lock, HelpCircle } from "lucide-react";
import { useConfirmAction } from "../../hooks/useConfirmAction";
import { useToast } from "../../hooks/useToast";
import { LicenseModel } from "../../systems/LicenseModel";
import { useLicense } from "../../hooks/useLicense";
import { PREMIUM_FEATURES, canAccessFeature } from "../../systems/premiumFlags";
import { Tutorial } from "../../walkthrough/Tutorial";

function ClearDataButton({ onClear }: { onClear: () => void }) {
  const { isArmed, trigger, reset } = useConfirmAction(onClear, 4000);

  return (
    <Button 
      variant="danger" 
      onClick={trigger} 
      onBlur={reset}
      className={`w-full transition-all ${isArmed ? "bg-red-700 font-bold" : ""}`}
    >
      {isArmed ? "🗑️ Clear all data? This cannot be undone." : "Clear All Data"}
    </Button>
  );
}

export function SettingsModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useAppState();
  const toast = useToast();
  const { isPro, deactivate } = useLicense();
  const [showLicenseModal, setShowLicenseModal] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  const handleClearData = () => {
    localStorage.clear();
    window.location.reload();
  };

  const handleExport = () => {
    if (!canAccessFeature(isPro, PREMIUM_FEATURES.EXPORT_BACKUP)) {
      toast.warning("Export & Backup is a Pro feature.");
      setShowLicenseModal(true);
      return;
    }
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "shelfsignal_backup.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    toast.success("Data exported successfully.");
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!canAccessFeature(isPro, PREMIUM_FEATURES.EXPORT_BACKUP)) {
      toast.warning("Export & Backup is a Pro feature.");
      setShowLicenseModal(true);
      return;
    }

    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedState = JSON.parse(e.target?.result as string);
          // Basic validation could be added here
          if (importedState && importedState.items && importedState.profiles) {
            localStorage.setItem("shelfSignal_inventory", JSON.stringify(importedState.items));
            localStorage.setItem("shelfSignal_profiles", JSON.stringify(importedState.profiles));
            localStorage.setItem("shelfSignal_activeProfileId", importedState.activeProfileId);
            toast.success("Data imported successfully. Reloading...");
            setTimeout(() => window.location.reload(), 1500);
          } else {
            toast.error("Invalid backup file format.");
          }
        } catch (error) {
          toast.error("Error parsing backup file.");
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white z-10">
            <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6 space-y-8">
            {/* Pro Section */}
            <div className="bg-teal-50 border border-teal-100 rounded-lg p-4">
              <h3 className="font-semibold text-teal-900 mb-2">ShelfSignal Pro</h3>
              {isPro ? (
                <div>
                  <div className="flex items-center text-teal-700 text-sm mb-4">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Pro features unlocked. Thank you!
                  </div>
                  <Button variant="ghost" onClick={deactivate} className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
                    Remove License
                  </Button>
                </div>
              ) : (
                <>
                  <ul className="text-sm text-teal-800 space-y-1 mb-4">
                    <li>✓ Unlimited items</li>
                    <li>✓ Advanced forecasting</li>
                    <li>✓ Export options</li>
                  </ul>
                  <Button onClick={() => setShowLicenseModal(true)} className="w-full">
                    Unlock Pro
                  </Button>
                </>
              )}
            </div>

            {/* Help & Support */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Help & Support</h3>
              <Button variant="outline" className="w-full justify-start" onClick={() => setShowTutorial(true)}>
                <HelpCircle className="w-4 h-4 mr-2 text-teal-600" /> Replay Tutorial
              </Button>
            </div>

            {/* Export & Backup Section */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Export & Backup</h3>
                {!isPro && <Lock className="w-4 h-4 text-teal-500" />}
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Save a copy of your data or restore from a previous backup.
              </p>
              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1" onClick={handleExport}>
                  <Download className="w-4 h-4 mr-2" /> Export
                </Button>
                <div className="flex-1 relative">
                  <input 
                    type="file" 
                    accept=".json" 
                    onChange={handleImport} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    title={!isPro ? "Unlock Pro to import" : "Import backup"}
                  />
                  <Button variant="outline" className="w-full pointer-events-none">
                    <Upload className="w-4 h-4 mr-2" /> Import
                  </Button>
                </div>
              </div>
            </div>

            {/* Data Section */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Data Management</h3>
              <p className="text-sm text-gray-500 mb-4">
                All data is stored locally in your browser.
              </p>
              <ClearDataButton onClear={handleClearData} />
            </div>
          </div>
        </div>
      </div>
      {showLicenseModal && <LicenseModel onClose={() => setShowLicenseModal(false)} />}
      {showTutorial && <Tutorial onClose={() => setShowTutorial(false)} />}
    </>
  );
}
