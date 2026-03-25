import { ToastMessage, ToastVariant } from "./toastTypes";

type Listener = (toasts: ToastMessage[]) => void;

class ToastManager {
  private toasts: ToastMessage[] = [];
  private listeners: Set<Listener> = new Set();

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }

  private notify() {
    this.listeners.forEach((listener) => listener([...this.toasts]));
  }

  add(message: string, variant: ToastVariant = "info", duration: number = 4000) {
    const id = Math.random().toString(36).substring(2, 9);
    const toast: ToastMessage = { id, message, variant, duration };
    this.toasts = [...this.toasts, toast];
    this.notify();

    if (duration > 0) {
      setTimeout(() => {
        this.remove(id);
      }, duration);
    }
  }

  remove(id: string) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.notify();
  }

  success(message: string, duration?: number) {
    this.add(message, "success", duration);
  }

  error(message: string, duration?: number) {
    this.add(message, "error", duration);
  }

  info(message: string, duration?: number) {
    this.add(message, "info", duration);
  }

  warning(message: string, duration?: number) {
    this.add(message, "warning", duration);
  }
}

export const toast = new ToastManager();
