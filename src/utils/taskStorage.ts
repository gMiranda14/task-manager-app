import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/task';

const TASKS_STORAGE_KEY = '@tasks';

export async function getTasks(): Promise<Task[]> {
  const storedData = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
  return storedData ? JSON.parse(storedData) : [];
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
}

export async function getTaskById(id: string): Promise<Task | undefined> {
  const tasks = await getTasks();
  return tasks.find((task) => task.id === id);
}

export async function addTask(newTask: Task): Promise<Task[]> {
  const tasks = await getTasks();
  const updatedTasks = [...tasks, newTask];
  await saveTasks(updatedTasks);
  return updatedTasks;
}

export async function updateTask(updatedTask: Task): Promise<Task[]> {
  const tasks = await getTasks();
  const updatedTasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task,
  );
  await saveTasks(updatedTasks);
  return updatedTasks;
}

export async function deleteTask(id: string): Promise<Task[]> {
  const tasks = await getTasks();
  const updatedTasks = tasks.filter((task) => task.id !== id);
  await saveTasks(updatedTasks);
  return updatedTasks;
}

export async function toggleTaskStatus(id: string): Promise<Task[]> {
  const tasks = await getTasks();
  const updatedTasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
  await saveTasks(updatedTasks);
  return updatedTasks;
}