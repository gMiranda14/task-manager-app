import React, { useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { useTheme } from '../context/ThemeContext';
import { Task } from '../types/task';
import { formatDateToBR, isOverdue } from '../utils/date';
import PriorityBadge from './PriorityBadge';
import CustomButton from './CustomButton';

interface TaskCardProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleStatus,
  onEdit,
  onDelete,
}) => {
  const { colors } = useTheme();
  const swipeableRef = useRef<Swipeable>(null);
  const overdue = isOverdue(task.dueDate, task.completed);

  const renderRightActions = (): React.ReactElement => (
    <TouchableOpacity
      style={[styles.deleteAction, { backgroundColor: colors.danger }]}
      onPress={() => {
        swipeableRef.current?.close();
        onDelete(task.id);
      }}
    >
      <Text style={styles.deleteText}>Excluir</Text>
    </TouchableOpacity>
  );

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={renderRightActions}
      overshootRight={false}
    >
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <View style={styles.headerRow}>
          <Text
            style={[
              styles.title,
              { color: colors.textPrimary },
              task.completed && styles.titleCompleted,
            ]}
          >
            {task.title}
          </Text>
          <PriorityBadge priority={task.priority} />
        </View>

        {task.category ? (
          <Text style={[styles.category, { color: colors.textSecondary }]}>
            #{task.category}
          </Text>
        ) : null}

        <Text
          style={[
            styles.dueDate,
            { color: overdue ? colors.danger : colors.textSecondary },
          ]}
        >
          {overdue ? 'Atrasada • ' : ''}
          {formatDateToBR(task.dueDate)}
        </Text>

        <View style={styles.actionsRow}>
          <CustomButton
            title={task.completed ? 'Reabrir' : 'Concluir'}
            variant={task.completed ? 'secondary' : 'success'}
            style={styles.actionButton}
            onPress={() => onToggleStatus(task.id)}
          />
          <CustomButton
            title="Editar"
            variant="primary"
            style={styles.actionButton}
            onPress={() => onEdit(task.id)}
          />
        </View>
      </View>
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    flexShrink: 1,
    marginRight: 8,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  category: {
    fontSize: 13,
    marginBottom: 4,
  },
  dueDate: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
  },
  deleteAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    borderRadius: 12,
    marginBottom: 12,
  },
  deleteText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

export default TaskCard;