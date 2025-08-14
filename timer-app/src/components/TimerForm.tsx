import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { clampNumber } from '../utils/time';

type Props = {
  onAdd: (label: string, durationSeconds: number) => void;
};

export default function TimerForm({ onAdd }: Props) {
  const [label, setLabel] = useState('');
  const [minutes, setMinutes] = useState('1');
  const [seconds, setSeconds] = useState('0');

  function handleAdd() {
    const min = clampNumber(parseInt(minutes || '0', 10) || 0, 0, 99);
    const sec = clampNumber(parseInt(seconds || '0', 10) || 0, 0, 59);
    const totalSeconds = min * 60 + sec;
    if (totalSeconds <= 0) return;
    onAdd(label.trim(), totalSeconds);
    setLabel('');
    setMinutes('1');
    setSeconds('0');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tạo hẹn giờ</Text>
      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.labelInput]}
          placeholder="Nhãn (tuỳ chọn)"
          value={label}
          onChangeText={setLabel}
          returnKeyType="done"
        />
      </View>
      <View style={styles.row}>
        <View style={styles.timeGroup}>
          <Text style={styles.timeLabel}>Phút</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={minutes}
            onChangeText={setMinutes}
            maxLength={2}
          />
        </View>
        <View style={styles.timeGroup}>
          <Text style={styles.timeLabel}>Giây</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={seconds}
            onChangeText={setSeconds}
            maxLength={2}
          />
        </View>
        <Pressable style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Thêm</Text>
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
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelInput: {
    flex: 1,
  },
  timeGroup: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginRight: 8,
  },
  timeLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
    minWidth: 80,
    fontSize: 16,
    backgroundColor: '#f9fafb',
  },
  addButton: {
    marginLeft: 'auto',
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});