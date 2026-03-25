import React from "react";
import { CheckCircle2, Sparkles } from "lucide-react";

export function LicenseCard() {
  return (
    <div className="bg-slate-900 text-white rounded-xl p-6 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-teal-500 rounded-full opacity-20 blur-2xl"></div>
      <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-emerald-500 rounded-full opacity-20 blur-2xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-teal-400" />
          <h3 className="text-xl font-bold tracking-tight">ShelfSignal Pro</h3>
        </div>
        
        <p className="text-slate-300 text-sm mb-6 leading-relaxed">
          Unlock the full power of household restock planning. No subscriptions, just a one-time license for lifelong peace of mind.
        </p>

        <ul className="space-y-3 mb-6">
          {[
            "Household Scenario Simulator",
            "Unlimited Household Profiles",
            "Advanced Forecasting Algorithms",
            "Export & Backup Options",
          ].map((feature, i) => (
            <li key={i} className="flex items-start text-sm text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-teal-400 mr-2 flex-shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
