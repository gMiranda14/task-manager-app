import type { NavigatorScreenParams } from '@react-navigation/native';

export type TaskStackParamList = {
  TaskList: undefined;
  TaskForm: { taskId?: string };
};

export type TabParamList = {
  TasksTab: NavigatorScreenParams<TaskStackParamList>;
  Summary: undefined;
};