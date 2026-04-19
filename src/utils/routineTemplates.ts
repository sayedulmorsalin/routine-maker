import { Routine, Task } from '@/types/routine';

// Helper to generate task IDs
const generateTaskId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// Helper to create tasks
const createTasks = (titles: string[]): Task[] => {
  return titles.map((title, index) => ({
    id: generateTaskId(),
    title,
    order: index,
    completed: false,
    duration: 30,
  }));
};

export interface RoutineTemplate {
  name: string;
  description: string;
  category: string;
  color: string;
  icon: string;
  tasks: string[];
  frequency: 'daily' | 'weekly';
  daysOfWeek?: ('monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday')[];
}

export const ROUTINE_TEMPLATES: Record<string, RoutineTemplate> = {
  // School Routines
  'school-morning': {
    name: 'School Morning Routine',
    description: 'Get ready for school',
    category: 'school',
    color: '#3b82f6',
    icon: '🏫',
    frequency: 'daily',
    tasks: [
      'Wake up and drink water',
      'Shower and get dressed',
      'Eat breakfast',
      'Pack backpack',
      'Check weather and dress accordingly',
      'Review schedule for the day',
    ],
  },
  'school-evening': {
    name: 'School Evening Routine',
    description: 'Study and prepare for next day',
    category: 'school',
    color: '#8b5cf6',
    icon: '📚',
    frequency: 'daily',
    tasks: [
      'Eat dinner',
      'Review today\'s lessons',
      'Complete homework',
      'Read textbooks for tomorrow',
      'Organize notes and materials',
      'Prepare clothes for tomorrow',
      'Get to bed on time',
    ],
  },

  // College Routines
  'college-study': {
    name: 'College Study Session',
    description: 'Focused study routine for college',
    category: 'college',
    color: '#10b981',
    icon: '🎓',
    frequency: 'daily',
    tasks: [
      'Find quiet study space',
      'Review lecture notes',
      'Complete readings',
      'Work on assignments',
      'Practice problem-solving',
      'Take breaks (10 min every 50 min)',
      'Summarize key concepts',
    ],
  },
  'college-class': {
    name: 'College Class Prep',
    description: 'Prepare before attending classes',
    category: 'college',
    color: '#06b6d4',
    icon: '🎯',
    frequency: 'daily',
    daysOfWeek: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    tasks: [
      'Review previous lecture notes',
      'Read assigned chapter',
      'Prepare questions for class',
      'Gather required materials',
      'Eat a good breakfast',
      'Arrive 5 minutes early',
      'Review class syllabus if needed',
    ],
  },

  // University Routines
  'university-research': {
    name: 'University Research Time',
    description: 'Dedicated research and project work',
    category: 'university',
    color: '#f59e0b',
    icon: '🔬',
    frequency: 'daily',
    tasks: [
      'Review research objectives',
      'Access relevant databases',
      'Read academic papers',
      'Take organized notes',
      'Update research journal',
      'Analyze findings',
      'Plan next steps',
    ],
  },
  'university-thesis': {
    name: 'Thesis/Project Work',
    description: 'Work on thesis, dissertation, or major project',
    category: 'university',
    color: '#ec4899',
    icon: '📖',
    frequency: 'daily',
    tasks: [
      'Review writing goals for the day',
      'Write or revise sections',
      'Research supporting materials',
      'Edit and proofread',
      'Update bibliography',
      'Backup work files',
      'Plan tomorrow\'s writing',
    ],
  },
  'university-exam-prep': {
    name: 'Exam Preparation',
    description: 'Comprehensive exam study routine',
    category: 'university',
    color: '#ef4444',
    icon: '✏️',
    frequency: 'daily',
    tasks: [
      'Review exam topics list',
      'Study one major topic in depth',
      'Create practice problems',
      'Solve previous year questions',
      'Make flashcards for key terms',
      'Take mock test',
      'Review weak areas',
      'Get proper rest',
    ],
  },
};

export const ROUTINE_CATEGORIES = {
  school: {
    name: 'School',
    icon: '🏫',
    description: 'Routines for school students',
  },
  college: {
    name: 'College',
    icon: '🎓',
    description: 'Routines for college students',
  },
  university: {
    name: 'University',
    icon: '📚',
    description: 'Routines for university/graduate students',
  },
};

export const getTemplateByKey = (key: string): RoutineTemplate | null => {
  return ROUTINE_TEMPLATES[key] || null;
};

export const getTemplatesByCategory = (category: string): [string, RoutineTemplate][] => {
  return Object.entries(ROUTINE_TEMPLATES).filter(([_, template]) => template.category === category);
};

export const createRoutineFromTemplate = (
  userId: string,
  templateKey: string,
  customTitle?: string
): Partial<Routine> | null => {
  const template = getTemplateByKey(templateKey);
  if (!template) return null;

  return {
    userId,
    title: customTitle || template.name,
    description: template.description,
    category: template.category,
    color: template.color,
    icon: template.icon,
    tasks: createTasks(template.tasks),
    schedule: {
      frequency: template.frequency,
      daysOfWeek: template.daysOfWeek,
      startDate: new Date(),
    },
    isActive: true,
    reminders: {
      enabled: true,
      timeBefore: 15,
    },
  };
};
