import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TimerModel } from './types';

const TIMERS_KEY = 'TIMERS_V1';

export async function loadTimers(): Promise<TimerModel[]> {
  try {
    const json = await AsyncStorage.getItem(TIMERS_KEY);
    if (!json) return [];
    const parsed: TimerModel[] = JSON.parse(json);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (error) {
    return [];
  }
}

export async function saveTimers(timers: TimerModel[]): Promise<void> {
  try {
    await AsyncStorage.setItem(TIMERS_KEY, JSON.stringify(timers));
  } catch (error) {
    // ignore for now
  }
}

export async function clearTimers(): Promise<void> {
  try {
    await AsyncStorage.removeItem(TIMERS_KEY);
  } catch {}
}