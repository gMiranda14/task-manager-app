import React, { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import FilterTabs from '../components/FilterTabs';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import { useTheme } from '../context/ThemeContext';
import { Task, TaskFilter } from '../types/task';
import { TaskStackParamList } from '../types/navigation';
import { deleteTask, getTasks, toggleTaskStatus } from '../utils/taskStorage';

type TaskListNavigationProp = NativeStackNavigationProp<TaskStackParamList, 'TaskList'>;
const TaskListScreen: React.FC = () => {
  const navigation = useNavigation<TaskListNavigationProp>();
  const { colors, mode, toggleTheme } = useTheme();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchText, setSearchText] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('todas');

  const loadTasks = useCallback(async (): Promise<void> => {
    const storedTasks = await getTasks();
    setTasks(storedTasks);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks]),
  );

  const handleToggleStatus = async (id: string): Promise<void> => {
    const updatedTasks = await toggleTaskStatus(id);
    setTasks(updatedTasks);
  };

  const handleDelete = (id: string): void => {
    Alert.alert(
      'Excluir tarefa',
      'Tem certeza que deseja excluir esta tarefa?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            const updatedTasks = await deleteTask(id);
            setTasks(updatedTasks);
          },
        },
      ],
    );
  };

  const handleEdit = (id: string): void => {
    navigation.navigate('TaskForm', { taskId: id });
  };

  const handleCreate = (): void => {
    navigation.navigate('TaskForm', {});
  };

  const filteredTasks = tasks
    .filter((task) => {
      if (activeFilter === 'pendentes') return !task.completed;
      if (activeFilter === 'concluidas') return task.completed;
      return true;
    })
    .filter((task) => {
      const query = searchText.trim().toLowerCase();
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.category.toLowerCase().includes(query)
      );
    });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.header, { color: colors.textPrimary }]}>
          Minhas Tarefas
        </Text>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeToggle}>
          <Text style={styles.themeIcon}>{mode === 'light' ? '🌙' : '☀️'}</Text>
        </TouchableOpacity>
      </View>

      <CustomInput
        placeholder="Buscar por título ou categoria..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <FilterTabs activeFilter={activeFilter} onChangeFilter={setActiveFilter} />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggleStatus={handleToggleStatus}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<EmptyState message="Nenhuma tarefa encontrada" />}
      />

      <CustomButton
        title="Nova Tarefa"
        variant="primary"
        style={styles.createButton}
        onPress={handleCreate}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
  },
  themeToggle: {
    padding: 8,
  },
  themeIcon: {
    fontSize: 22,
  },
  listContent: {
    paddingBottom: 20,
  },
  createButton: {
    marginBottom: 24,
  },
});

export default TaskListScreen;