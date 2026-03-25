import { toast } from "../systems/toastManager";

export function useToast() {
  return {
    success: (msg: string, duration?: number) => toast.success(msg, duration),
    error: (msg: string, duration?: number) => toast.error(msg, duration),
    info: (msg: string, duration?: number) => toast.info(msg, duration),
    warning: (msg: string, duration?: number) => toast.warning(msg, duration),
  };
}
