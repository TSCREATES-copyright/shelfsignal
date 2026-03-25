import React, { useEffect, useState } from "react";
import { ToastMessage } from "./toastTypes";
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from "lucide-react";

export const ToastUI: React.FC<{ toast: ToastMessage; onRemove: (id: string) => void }> = ({ toast, onRemove }) => {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (toast.duration) {
      const timer = setTimeout(() => {
        setIsLeaving(true);
        setTimeout(() => onRemove(toast.id), 300); // Wait for exit animation
      }, toast.duration);
      return () => clearTimeout(timer);
    }
  }, [toast, onRemove]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  };

  const variants = {
    success: "bg-teal-50 border-teal-200 text-teal-800",
    error: "bg-red-50 border-red-200 text-red-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-teal-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  return (
    <div
      className={`pointer-events-auto flex items-start p-4 mb-3 rounded-lg border shadow-lg transition-all duration-300 transform ${
        isLeaving ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
      } ${variants[toast.variant]}`}
    >
      <div className="flex-shrink-0 mr-3 mt-0.5">{icons[toast.variant]}</div>
      <div className="flex-1 mr-4 text-sm font-medium">{toast.message}</div>
      <button onClick={handleClose} className="flex-shrink-0 text-gray-400 hover:text-gray-600 focus:outline-none">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
