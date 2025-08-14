export type TimerModel = {
  id: string;
  label: string;
  durationMs: number;
  remainingMs: number;
  isRunning: boolean;
  endTimestamp?: number;
  notificationId?: string;
  createdAt: number;
};