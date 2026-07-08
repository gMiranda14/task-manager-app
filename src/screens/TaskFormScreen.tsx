import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useTheme } from '../context/ThemeContext';
import { Task, TaskPriority } from '../types/task';
import { TaskStackParamList } from '../types/navigation';
import { addTask, getTaskById, updateTask } from '../utils/taskStorage';
import { priorityMeta, priorityOrder } from '../constants/priorities';
import { formatDateToBR } from '../utils/date';

type TaskFormNavigationProp = NativeStackNavigationProp<TaskStackParamList, 'TaskForm'>;
type TaskFormRouteProp = RouteProp<TaskStackParamList, 'TaskForm'>;

const TaskFormScreen: React.FC = () => {
  const navigation = useNavigation<TaskFormNavigationProp>();
  const route = useRoute<TaskFormRouteProp>();
  const { colors } = useTheme();
  const taskId = route.params?.taskId;

  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [priority, setPriority] = useState<TaskPriority>('media');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [createdAt, setCreatedAt] = useState<string>(new Date().toISOString());
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadTask = async (): Promise<void> => {
      if (taskId) {
        const existingTask = await getTaskById(taskId);
        if (existingTask) {
          setTitle(existingTask.title);
          setDescription(existingTask.description);
          setCategory(existingTask.category);
          setPriority(existingTask.priority);
          setDueDate(existingTask.dueDate ? new Date(existingTask.dueDate) : null);
          setCompleted(existingTask.completed);
          setCreatedAt(existingTask.createdAt);
        }
      }
      setLoading(false);
    };
    loadTask();
  }, [taskId]);

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date): void => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const handleSave = async (): Promise<void> => {
    if (title.trim().length === 0) {
      Alert.alert('Atenção', 'O título da tarefa é obrigatório.');
      return;
    }

    const taskToSave: Task = {
      id: taskId ?? Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      priority,
      dueDate: dueDate ? dueDate.toISOString() : null,
      completed,
      createdAt,
    };

    if (taskId) {
      await updateTask(taskToSave);
    } else {
      await addTask(taskToSave);
    }

    navigation.goBack();
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textSecondary, marginTop: 80, textAlign: 'center' }}>
          Carregando...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={[styles.header, { color: colors.textPrimary }]}>
        {taskId ? 'Editar Tarefa' : 'Nova Tarefa'}
      </Text>

      <CustomInput
        label="Título"
        placeholder="Digite o título da tarefa"
        value={title}
        onChangeText={setTitle}
      />

      <CustomInput
        label="Descrição"
        placeholder="Digite a descrição"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        style={styles.textArea}
      />

      <CustomInput
        label="Categoria"
        placeholder="Ex: Trabalho, Estudos, Casa"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={[styles.label, { color: colors.textSecondary }]}>Prioridade</Text>
      <View style={styles.priorityRow}>
        {priorityOrder.map((priorityOption) => {
          const meta = priorityMeta[priorityOption];
          const isActive = priority === priorityOption;
          return (
            <TouchableOpacity
              key={priorityOption}
              style={[
                styles.priorityOption,
                {
                  borderColor: meta.color,
                  backgroundColor: isActive ? meta.color : 'transparent',
                },
              ]}
              onPress={() => setPriority(priorityOption)}
            >
              <Text style={{ color: isActive ? '#FFFFFF' : meta.color, fontWeight: '700' }}>
                {meta.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={[styles.label, { color: colors.textSecondary }]}>Data de vencimento</Text>
      <TouchableOpacity
        style={[styles.dateButton, { borderColor: colors.border, backgroundColor: colors.surface }]}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={{ color: colors.textPrimary }}>
          {dueDate ? formatDateToBR(dueDate.toISOString()) : 'Selecionar data (opcional)'}
        </Text>
      </TouchableOpacity>

      {dueDate ? (
        <CustomButton
          title="Remover data"
          variant="outline"
          style={styles.removeDateButton}
          onPress={() => setDueDate(null)}
        />
      ) : null}

      {showDatePicker ? (
        <DateTimePicker
          value={dueDate ?? new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      ) : null}

      <CustomButton title="Salvar" variant="primary" onPress={handleSave} style={styles.saveButton} />
      <CustomButton
        title="Cancelar"
        variant="secondary"
        onPress={() => navigation.goBack()}
        style={styles.cancelButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 40 },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 24 },
  textArea: { height: 100, textAlignVertical: 'top' },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  priorityRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  priorityOption: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  dateButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  removeDateButton: { marginBottom: 20 },
  saveButton: { marginTop: 12 },
  cancelButton: { marginTop: 12 },
});

export default TaskFormScreen;