import React from "react";

export function Badge({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "critical" | "high" | "medium" | "low" }) {
  const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors";
  const variants = {
    default: "bg-gray-100 text-gray-800",
    critical: "bg-red-100 text-red-800",
    high: "bg-orange-100 text-orange-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-green-100 text-green-800",
  };
  return <span className={`${base} ${variants[variant]}`}>{children}</span>;
}
