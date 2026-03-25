import React, { useState } from "react";
import { useLicense } from "../hooks/useLicense";
import { LicenseCard } from "../components/ui/LicenseCard";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { X, Key } from "lucide-react";

export function LicenseModel({ onClose }: { onClose: () => void }) {
  const { isPro, activate } = useLicense();
  const [key, setKey] = useState("");

  const handleActivate = () => {
    if (activate(key)) {
      setTimeout(onClose, 1500);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Upsell Card */}
        <div className="md:w-1/2 p-6 md:p-8 bg-slate-900 flex flex-col justify-center">
          <LicenseCard />
        </div>

        {/* Right Side: Activation Form */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Activate Pro</h2>
            <p className="text-gray-500 text-sm mb-8">
              Enter your license key below to unlock all premium features.
            </p>

            {isPro ? (
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Key className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-lg font-semibold text-teal-900 mb-1">License Active</h3>
                <p className="text-teal-700 text-sm">You have successfully unlocked ShelfSignal Pro.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">License Key</label>
                  <Input 
                    placeholder="SHELF-XXXX-XXXX" 
                    value={key} 
                    onChange={(e) => setKey(e.target.value.toUpperCase())}
                    className="font-mono uppercase tracking-widest text-lg py-6"
                  />
                </div>
                <Button onClick={handleActivate} className="w-full py-6 text-lg" disabled={!key.trim()}>
                  Unlock Pro Features
                </Button>
                <div className="text-center mt-4">
                  <a href="#" className="text-xs text-teal-600 hover:text-teal-800 font-medium">
                    Where do I get a license key?
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
