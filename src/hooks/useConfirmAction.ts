import { useState, useCallback, useEffect } from "react";

export function useConfirmAction(action: () => void, timeoutMs: number = 3000) {
  const [isArmed, setIsArmed] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isArmed) {
      timer = setTimeout(() => {
        setIsArmed(false);
      }, timeoutMs);
    }
    return () => clearTimeout(timer);
  }, [isArmed, timeoutMs]);

  const trigger = useCallback(() => {
    if (isArmed) {
      action();
      setIsArmed(false);
    } else {
      setIsArmed(true);
    }
  }, [isArmed, action]);

  const reset = useCallback(() => {
    setIsArmed(false);
  }, []);

  return { isArmed, trigger, reset };
}
