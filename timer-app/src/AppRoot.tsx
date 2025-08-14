import React from 'react';
import { SafeAreaView, View, FlatList, Text, StyleSheet } from 'react-native';
import TimerForm from './components/TimerForm';
import TimerItem from './components/TimerItem';
import { useTimers } from './hooks/useTimers';

export default function AppRoot() {
  const { timers, view, addTimer, toggleTimer, resetTimer, deleteTimer } = useTimers();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.header}>Hẹn giờ</Text>
        <TimerForm onAdd={addTimer} />
        <FlatList
          data={timers}
          keyExtractor={t => t.id}
          renderItem={({ item }) => (
            <TimerItem
              timer={item}
              remainingMs={view.get(item.id) ?? item.remainingMs}
              onToggle={toggleTimer}
              onReset={resetTimer}
              onDelete={deleteTimer}
            />
          )}
          ListEmptyComponent={<Text style={styles.empty}>Chưa có hẹn giờ nào. Hãy tạo mới!</Text>}
          contentContainerStyle={timers.length === 0 ? styles.emptyContainer : undefined}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 12,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    color: '#6b7280',
  },
});