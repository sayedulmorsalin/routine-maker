import { Routine, Task } from '@/types/routine';
import { format, addDays, getDay, getDaysInMonth } from 'date-fns';

export const generateRoutineId = () => `routine_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const generateTaskId = () => `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const calculateCompletionPercentage = (tasks: Task[]): number => {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.completed).length;
  return Math.round((completed / tasks.length) * 100);
};

export const getTotalDuration = (tasks: Task[]): number => {
  return tasks.reduce((total, task) => total + (task.duration || 0), 0);
};

export const sortTasksByOrder = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => a.order - b.order);
};

export const reorderTasks = (tasks: Task[], fromIndex: number, toIndex: number): Task[] => {
  const sorted = sortTasksByOrder(tasks);
  const [removed] = sorted.splice(fromIndex, 1);
  sorted.splice(toIndex, 0, removed);
  
  return sorted.map((task, index) => ({
    ...task,
    order: index,
  }));
};

export const getRoutineOccurrences = (routine: Routine, startDate: Date, endDate: Date): Date[] => {
  const occurrences: Date[] = [];
  const { frequency, daysOfWeek, dayOfMonth, customDays } = routine.schedule;
  
  let currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    let shouldInclude = false;
    
    if (frequency === 'daily') {
      shouldInclude = true;
    } else if (frequency === 'weekly' && daysOfWeek) {
      const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      const currentDay = dayNames[getDay(currentDate)] as any;
      shouldInclude = daysOfWeek.includes(currentDay);
    } else if (frequency === 'monthly' && dayOfMonth) {
      shouldInclude = currentDate.getDate() === dayOfMonth;
    } else if (frequency === 'custom' && customDays) {
      const daysDiff = Math.floor((currentDate.getTime() - routine.schedule.startDate.getTime()) / (1000 * 60 * 60 * 24));
      shouldInclude = daysDiff % customDays === 0;
    }
    
    if (shouldInclude) {
      occurrences.push(new Date(currentDate));
    }
    
    currentDate = addDays(currentDate, 1);
  }
  
  return occurrences;
};

export const getNextRoutineOccurrence = (routine: Routine): Date | null => {
  const today = new Date();
  const occurrences = getRoutineOccurrences(routine, today, addDays(today, 365));
  return occurrences.length > 0 ? occurrences[0] : null;
};

export const formatRoutineFrequency = (frequency: string, daysOfWeek?: string[]): string => {
  switch (frequency) {
    case 'daily':
      return 'Every day';
    case 'weekly':
      return `Every ${daysOfWeek?.join(', ') || 'week'}`;
    case 'monthly':
      return 'Every month';
    case 'custom':
      return 'Custom schedule';
    default:
      return 'Not scheduled';
  }
};
