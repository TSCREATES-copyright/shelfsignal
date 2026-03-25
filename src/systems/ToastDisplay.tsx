import React, { useEffect, useState } from "react";
import { toast } from "./toastManager";
import { ToastMessage } from "./toastTypes";
import { ToastUI } from "./ToastUI";

export function ToastDisplay() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const unsubscribe = toast.subscribe(setToasts);
    return () => unsubscribe();
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end pointer-events-none">
      {toasts.map((t) => (
        <ToastUI key={t.id} toast={t} onRemove={(id) => toast.remove(id)} />
      ))}
    </div>
  );
}
