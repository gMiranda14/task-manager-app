import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { Task } from '../types/task';
import { getTasks } from '../utils/taskStorage';
import { isOverdue } from '../utils/date';
import { priorityMeta, priorityOrder } from '../constants/priorities';

interface SummaryData {
  total: number;
  pending: number;
  completed: number;
  overdue: number;
}

const SummaryScreen: React.FC = () => {
  const { colors } = useTheme();
  const [summary, setSummary] = useState<SummaryData>({
    total: 0,
    pending: 0,
    completed: 0,
    overdue: 0,
  });
  const [priorityCounts, setPriorityCounts] = useState<Record<string, number>>({});

  const loadSummary = useCallback(async (): Promise<void> => {
    const tasks: Task[] = await getTasks();

    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter((task) => isOverdue(task.dueDate, task.completed)).length;

    const counts: Record<string, number> = { alta: 0, media: 0, baixa: 0 };
    tasks.forEach((task) => {
      counts[task.priority] += 1;
    });

    setSummary({ total, pending, completed, overdue });
    setPriorityCounts(counts);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadSummary();
    }, [loadSummary]),
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.header, { color: colors.textPrimary }]}>Resumo das Tarefas</Text>

      <View style={styles.cardsRow}>
        <View style={[styles.card, { backgroundColor: colors.primary }]}>
          <Text style={styles.cardValue}>{summary.total}</Text>
          <Text style={styles.cardLabel}>Total</Text>
        </View>
        <View style={[styles.card, { backgroundColor: colors.warning }]}>
          <Text style={styles.cardValue}>{summary.pending}</Text>
          <Text style={styles.cardLabel}>Pendentes</Text>
        </View>
        <View style={[styles.card, { backgroundColor: colors.success }]}>
          <Text style={styles.cardValue}>{summary.completed}</Text>
          <Text style={styles.cardLabel}>Concluídas</Text>
        </View>
      </View>

      {summary.overdue > 0 ? (
        <View style={[styles.overdueBanner, { backgroundColor: colors.danger }]}>
          <Text style={styles.overdueText}>
            ⚠ {summary.overdue} tarefa(s) atrasada(s)
          </Text>
        </View>
      ) : null}

      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
        Por prioridade
      </Text>
      {priorityOrder.map((priorityKey) => {
        const meta = priorityMeta[priorityKey];
        return (
          <View key={priorityKey} style={styles.priorityRow}>
            <View style={[styles.priorityDot, { backgroundColor: meta.color }]} />
            <Text style={[styles.priorityLabel, { color: colors.textPrimary }]}>
              {meta.label}
            </Text>
            <Text style={[styles.priorityCount, { color: colors.textSecondary }]}>
              {priorityCounts[priorityKey] ?? 0}
            </Text>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 60 },
  content: { paddingBottom: 40 },
  header: { fontSize: 26, fontWeight: '700', marginBottom: 24 },
  cardsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  card: { flex: 1, borderRadius: 14, paddingVertical: 24, alignItems: 'center', marginHorizontal: 4 },
  cardValue: { fontSize: 32, fontWeight: '800', color: '#FFFFFF' },
  cardLabel: { marginTop: 8, fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  overdueBanner: { borderRadius: 10, padding: 12, marginBottom: 24 },
  overdueText: { color: '#FFFFFF', fontWeight: '700', textAlign: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  priorityRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  priorityDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  priorityLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  priorityCount: { fontSize: 15, fontWeight: '700' },
});

export default SummaryScreen;