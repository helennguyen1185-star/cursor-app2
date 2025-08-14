import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { loadTimers, saveTimers } from '../storage';
import type { TimerModel } from '../types';
import { cancelNotificationAsync, ensureNotificationPermissionAsync, prepareAndroidChannelAsync, scheduleTimerEndNotification } from '../notifications';

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function useTimers() {
  const [timers, setTimers] = useState<TimerModel[]>([]);
  const [now, setNow] = useState<number>(Date.now());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // tick every 200ms for smoother countdown
  useEffect(() => {
    intervalRef.current = setInterval(() => setNow(Date.now()), 200);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // persist on change
  useEffect(() => {
    saveTimers(timers).catch(() => {});
  }, [timers]);

  // load initial
  useEffect(() => {
    (async () => {
      await prepareAndroidChannelAsync();
      await ensureNotificationPermissionAsync();
      const stored = await loadTimers();
      // normalize running timers after reload
      setTimers(
        stored.map(t => {
          if (t.isRunning && t.endTimestamp) {
            const remaining = Math.max(0, t.endTimestamp - Date.now());
            return { ...t, remainingMs: remaining, isRunning: remaining > 0 };
          }
          return t;
        })
      );
    })();
  }, []);

  // handle app state changes to adjust timers
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      if (state === 'active') {
        setNow(Date.now());
        setTimers(prev => prev.map(t => {
          if (t.isRunning && t.endTimestamp) {
            const remaining = Math.max(0, t.endTimestamp - Date.now());
            return { ...t, remainingMs: remaining, isRunning: remaining > 0 };
          }
          return t;
        }));
      }
    });
    return () => sub.remove();
  }, []);

  const view = useMemo(() => {
    const withRemaining = timers.map(t => {
      const remaining = t.isRunning && t.endTimestamp ? Math.max(0, t.endTimestamp - now) : t.remainingMs;
      return [t.id, remaining] as const;
    });
    return new Map(withRemaining);
  }, [timers, now]);

  const addTimer = useCallback(async (label: string, durationSeconds: number) => {
    const durationMs = durationSeconds * 1000;
    const id = generateId();
    const timer: TimerModel = {
      id,
      label,
      durationMs,
      remainingMs: durationMs,
      isRunning: false,
      createdAt: Date.now(),
    };
    setTimers(prev => [timer, ...prev]);
  }, []);

  const toggleTimer = useCallback(async (id: string) => {
    let nextState: TimerModel[] = [];
    setTimers(prev => {
      nextState = prev.map(t => {
        if (t.id !== id) return t;
        if (t.isRunning) {
          const remaining = t.endTimestamp ? Math.max(0, t.endTimestamp - Date.now()) : t.remainingMs;
          return { ...t, isRunning: false, endTimestamp: undefined, remainingMs: remaining };
        }
        const endTs = Date.now() + t.remainingMs;
        return { ...t, isRunning: true, endTimestamp: endTs };
      });
      return nextState;
    });

    const current = nextState.find(t => t.id === id);
    if (!current) return;
    if (current.isRunning) {
      const seconds = Math.max(1, Math.ceil(current.remainingMs / 1000));
      const notifId = await scheduleTimerEndNotification(current.label, seconds);
      setTimers(prev => prev.map(t => t.id === id ? { ...t, notificationId: notifId } : t));
    } else {
      await cancelNotificationAsync(current.notificationId);
      setTimers(prev => prev.map(t => t.id === id ? { ...t, notificationId: undefined } : t));
    }
  }, []);

  const resetTimer = useCallback(async (id: string) => {
    const timer = timers.find(t => t.id === id);
    if (timer?.notificationId) await cancelNotificationAsync(timer.notificationId);
    setTimers(prev => prev.map(t => t.id === id ? { ...t, remainingMs: t.durationMs, isRunning: false, endTimestamp: undefined, notificationId: undefined } : t));
  }, [timers]);

  const deleteTimer = useCallback(async (id: string) => {
    const timer = timers.find(t => t.id === id);
    if (timer?.notificationId) await cancelNotificationAsync(timer.notificationId);
    setTimers(prev => prev.filter(t => t.id !== id));
  }, [timers]);

  // auto-stop timers that reach zero
  useEffect(() => {
    setTimers(prev => prev.map(t => {
      const remaining = t.isRunning && t.endTimestamp ? Math.max(0, t.endTimestamp - now) : t.remainingMs;
      if (t.isRunning && remaining <= 0) {
        return { ...t, isRunning: false, remainingMs: 0, endTimestamp: undefined };
      }
      return t;
    }));
  }, [now]);

  return {
    timers,
    view, // Map of id -> remainingMs (derived in real-time)
    addTimer,
    toggleTimer,
    resetTimer,
    deleteTimer,
  };
}