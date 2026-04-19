export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

// Break/Recess time during class
export interface ClassBreak {
  id: string;
  name: string; // e.g., "Tea Break", "Lunch Break"
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
}

// Class Schedule types
export interface ClassSchedule {
  id: string;
  userId: string;
  courseCode: string; // e.g., "SE 212"
  courseTitle: string; // e.g., "Software Requirement Specifications & Analysis"
  teachers: string[]; // Support multiple teachers
  classrooms: string[]; // Support multiple classrooms
  section: string;
  batch?: string;
  daysOfWeek: DayOfWeek[];
  startTime: string; // HH:MM format (e.g., "09:00")
  endTime: string; // HH:MM format (e.g., "11:00")
  breaks: ClassBreak[]; // One or more break times
  capacity?: number;
  numberOfStudents?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

export interface ClassProgress {
  id: string;
  userId: string;
  classId: string;
  date: Date;
  attendanceCount?: number;
  notes?: string;
}

// Legacy Routine types (kept for backwards compatibility)
export type RoutineFrequency = 'daily' | 'weekly' | 'monthly' | 'custom';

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

// ===== MASTER DATA TYPES FOR ROUTINE GENERATION =====

// Batch - represents year level (1st, 2nd, 3rd year)
export interface Batch {
  id: string;
  userId: string;
  name: string; // e.g., "1st Year", "2nd Year", "3rd Year"
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Section - represents groups within a batch (A, B, C, etc.)
export interface Section {
  id: string;
  userId: string;
  name: string; // e.g., "Section A", "Section B"
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Teacher - represents a teacher/instructor
export interface Teacher {
  id: string;
  userId: string;
  name: string;
  email?: string;
  phone?: string;
  qualifications?: string;
  specialization?: string;
  maxClassesPerWeek?: number;
  createdAt: Date;
  updatedAt: Date;
}

// Course - represents a course/subject
export interface Course {
  id: string;
  userId: string;
  code: string; // e.g., "SE-212"
  title: string; // e.g., "Software Requirement Specifications"
  description?: string;
  credits?: number;
  type?: 'theory' | 'lab' | 'practical' | 'mixed';
  prerequisite?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Classroom - represents a physical classroom/room
export interface Classroom {
  id: string;
  userId: string;
  name: string; // e.g., "Room 101", "Lab A"
  capacity: number;
  type?: 'lecture' | 'lab' | 'seminar' | 'practical';
  amenities?: string[]; // e.g., ["projector", "computer", "whiteboard"]
  createdAt: Date;
  updatedAt: Date;
}

// TimeSlot - represents available class time
export interface TimeSlot {
  id: string;
  userId: string;
  name: string; // e.g., "Morning Slot 1", "Afternoon Slot"
  day: DayOfWeek;
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  createdAt: Date;
  updatedAt: Date;
}

// CourseRequirement - specifies which courses for which batch/section
export interface CourseRequirement {
  id: string;
  userId: string;
  courseId: string;
  batchId: string;
  sectionId: string;
  frequency: number; // times per week (default: 2)
  createdAt: Date;
  updatedAt: Date;
}

// RoutineTemplate - configuration for generation
export interface RoutineTemplate {
  id: string;
  userId: string;
  name: string; // e.g., "2026 Spring Schedule"
  description?: string;
  batchIds: string[];
  sectionIds: string[];
  courseRequirements: CourseRequirement[];
  preferredTimeSlots: TimeSlot[];
  numberOfVersions: number; // 2-3 versions
  createdAt: Date;
  updatedAt: Date;
}

// GeneratedRoutine - the actual generated schedule
export interface GeneratedRoutine {
  id: string;
  userId: string;
  templateId: string;
  versionNumber: number; // 1, 2, 3, etc.
  name: string; // e.g., "Version 1 - Morning Schedule"
  classes: ClassSchedule[];
  createdAt: Date;
  updatedAt: Date;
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
