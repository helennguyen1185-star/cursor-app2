import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { TimerModel } from '../types';
import { formatMillis } from '../utils/time';

type Props = {
  timer: TimerModel;
  remainingMs: number;
  onToggle: (id: string) => void;
  onReset: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TimerItem({ timer, remainingMs, onToggle, onReset, onDelete }: Props) {
  const isFinished = remainingMs <= 0 && !timer.isRunning;

  return (
    <View style={[styles.container, isFinished && styles.finished]}> 
      <View style={styles.headerRow}>
        <Text style={styles.label}>{timer.label || 'Hẹn giờ'}</Text>
        <Text style={styles.time}>{formatMillis(remainingMs)}</Text>
      </View>
      <View style={styles.controlsRow}>
        <Pressable style={[styles.button, timer.isRunning ? styles.pause : styles.start]} onPress={() => onToggle(timer.id)}>
          <Text style={styles.buttonText}>{timer.isRunning ? 'Tạm dừng' : 'Bắt đầu'}</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.reset, { marginLeft: 8 }]} onPress={() => onReset(timer.id)}>
          <Text style={styles.buttonText}>Đặt lại</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.delete, { marginLeft: 8 }]} onPress={() => onDelete(timer.id)}>
          <Text style={styles.buttonText}>Xoá</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 12,
  },
  finished: {
    opacity: 0.7,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  time: {
    fontVariant: ['tabular-nums'],
    fontSize: 20,
    fontWeight: '700',
  },
  controlsRow: {
    flexDirection: 'row',
  },
  button: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  start: {
    backgroundColor: '#16a34a',
  },
  pause: {
    backgroundColor: '#f59e0b',
  },
  reset: {
    backgroundColor: '#2563eb',
  },
  delete: {
    backgroundColor: '#ef4444',
  },
});