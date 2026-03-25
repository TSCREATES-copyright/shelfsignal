import { useEffect, useState } from "react";
import { confirmationQueue, ConfirmationState, ConfirmationType } from "../systems/confirmationQueue";

export function useConfirmation() {
  const [state, setState] = useState<ConfirmationState>({
    current: null,
    stage: 'first',
    timeRemaining: 0,
  });

  useEffect(() => {
    const unsubscribe = confirmationQueue.subscribe((newState) => {
      setState(newState);
    });
    return unsubscribe;
  }, []);

  const request = (
    type: ConfirmationType,
    title: string,
    firstWarning: string,
    secondWarning: string,
    onConfirm: () => void,
    onCancel?: () => void,
    timeoutMs?: number
  ) => {
    confirmationQueue.request({
      id: Math.random().toString(36).substring(7),
      type,
      title,
      firstWarning,
      secondWarning,
      onConfirm,
      onCancel,
      timeoutMs,
    });
  };

  const acknowledge = () => confirmationQueue.acknowledge();
  const confirm = () => confirmationQueue.confirm();
  const cancel = () => confirmationQueue.cancel();
  const clear = () => confirmationQueue.clear();

  return { state, request, acknowledge, confirm, cancel, clear };
}
