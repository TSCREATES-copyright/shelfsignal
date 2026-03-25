import React from "react";
import { CheckCircle2 } from "lucide-react";

export function PremiumBadge() {
  return (
    <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
      <CheckCircle2 className="w-3 h-3 mr-1" />
      Pro
    </div>
  );
}
