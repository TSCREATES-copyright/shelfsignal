export type ConfirmationType = 
  | 'delete-item' 
  | 'clear-history' 
  | 'reset-profile' 
  | 'clear-storage' 
  | 'remove-template' 
  | 'archive-items'
  | 'downgrade-license';

export interface ConfirmationRequest {
  id: string;
  type: ConfirmationType;
  title: string;
  firstWarning: string;
  secondWarning: string;
  onConfirm: () => void;
  onCancel?: () => void;
  timeoutMs?: number;
}

export interface ConfirmationState {
  current: ConfirmationRequest | null;
  stage: 'first' | 'second';
  timeRemaining?: number;
}

type Listener = (state: ConfirmationState) => void;

class ConfirmationQueue {
  private queue: ConfirmationRequest[] = [];
  private current: ConfirmationRequest | null = null;
  private stage: 'first' | 'second' = 'first';
  private listeners: Set<Listener> = new Set();
  private timeoutHandle: NodeJS.Timeout | null = null;
  private countdownHandle: NodeJS.Timeout | null = null;
  private timeRemaining: number = 0;

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    this.notifyListeners();
    return () => { this.listeners.delete(listener); };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => 
      listener({ current: this.current, stage: this.stage, timeRemaining: this.timeRemaining })
    );
  }

  private processNext() {
    if (this.queue.length === 0) {
      this.current = null;
      this.stage = 'first';
      this.timeRemaining = 0;
      this.notifyListeners();
      return;
    }
    this.current = this.queue.shift() || null;
    this.stage = 'first';
    this.timeRemaining = 0;
    this.notifyListeners();

    // Auto-dismiss first warning after timeout
    if (this.current) {
      const timeout = this.current.timeoutMs || 5000;
      this.timeoutHandle = setTimeout(() => {
        this.cancel();
      }, timeout);
    }
  }

  request(req: ConfirmationRequest): void {
    this.queue.push(req);
    if (!this.current) {
      this.processNext();
    }
  }

  acknowledge(): void {
    if (!this.current || this.stage !== 'first') return;

    // Clear first warning timeout
    if (this.timeoutHandle) {
      clearTimeout(this.timeoutHandle);
    }

    this.stage = 'second';
    this.timeRemaining = 3;
    this.notifyListeners();

    // Start countdown timer
    this.countdownHandle = setInterval(() => {
      this.timeRemaining--;
      this.notifyListeners();
      if (this.timeRemaining <= 0) {
        clearInterval(this.countdownHandle!);
        this.cancel();
      }
    }, 1000);
  }

  confirm(): void {
    if (!this.current || this.stage !== 'second') return;

    if (this.countdownHandle) clearInterval(this.countdownHandle);
    if (this.timeoutHandle) clearTimeout(this.timeoutHandle);

    const onConfirm = this.current.onConfirm;
    this.current = null;
    this.stage = 'first';
    this.timeRemaining = 0;
    this.notifyListeners();

    onConfirm();
    this.processNext();
  }

  cancel(): void {
    if (this.countdownHandle) clearInterval(this.countdownHandle);
    if (this.timeoutHandle) clearTimeout(this.timeoutHandle);

    const onCancel = this.current?.onCancel;
    this.current = null;
    this.stage = 'first';
    this.timeRemaining = 0;
    this.notifyListeners();

    if (onCancel) onCancel();
    this.processNext();
  }

  clear(): void {
    if (this.countdownHandle) clearInterval(this.countdownHandle);
    if (this.timeoutHandle) clearTimeout(this.timeoutHandle);
    this.queue = [];
    this.current = null;
    this.stage = 'first';
    this.timeRemaining = 0;
    this.notifyListeners();
  }
}

export const confirmationQueue = new ConfirmationQueue();
