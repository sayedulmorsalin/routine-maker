export type RoutineFrequency = 'daily' | 'weekly' | 'monthly' | 'custom';

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface Task {
  id: string;
  title: string;
  description?: string;
  duration?: number; // in minutes
  order: number;
  completed?: boolean;
  completedAt?: Date;
  notes?: string;
}

export interface RoutineSchedule {
  frequency: RoutineFrequency;
  daysOfWeek?: DayOfWeek[]; // for weekly routines
  dayOfMonth?: number; // for monthly routines (1-31)
  startDate: Date;
  endDate?: Date;
  customDays?: number; // for custom routines (every X days)
}

export interface Routine {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category?: string;
  color?: string;
  icon?: string;
  schedule: RoutineSchedule;
  tasks: Task[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  reminders?: {
    enabled: boolean;
    timeBefore?: number; // in minutes
  };
  notes?: string;
}

export interface RoutineProgress {
  id: string;
  userId: string;
  routineId: string;
  date: Date;
  completedTasks: number;
  totalTasks: number;
  completionPercentage: number;
  notes?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences: {
    theme: 'light' | 'dark';
    defaultReminder: number;
    weekStartDay: DayOfWeek;
  };
  createdAt: Date;
  updatedAt: Date;
}
