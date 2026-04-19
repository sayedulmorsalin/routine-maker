import { 
  Routine, RoutineProgress, Task, ClassSchedule, ClassProgress,
  Batch, Section, Teacher, Course, Classroom, TimeSlot, 
  CourseRequirement, RoutineTemplate, GeneratedRoutine, DayOfWeek
} from '@/types/routine';

const ROUTINES_STORAGE_KEY = 'routine-maker-routines';
const CLASSES_STORAGE_KEY = 'routine-maker-classes';
const PROGRESS_STORAGE_KEY = 'routine-maker-progress';
const CLASS_PROGRESS_STORAGE_KEY = 'routine-maker-class-progress';

// Master data storage keys
const BATCHES_STORAGE_KEY = 'routine-maker-batches';
const SECTIONS_STORAGE_KEY = 'routine-maker-sections';
const TEACHERS_STORAGE_KEY = 'routine-maker-teachers';
const COURSES_STORAGE_KEY = 'routine-maker-courses';
const CLASSROOMS_STORAGE_KEY = 'routine-maker-classrooms';
const TIMESLOTS_STORAGE_KEY = 'routine-maker-timeslots';
const COURSE_REQUIREMENTS_STORAGE_KEY = 'routine-maker-course-requirements';
const ROUTINE_TEMPLATES_STORAGE_KEY = 'routine-maker-routine-templates';
const GENERATED_ROUTINES_STORAGE_KEY = 'routine-maker-generated-routines';

// ======================== CLASS SCHEDULE FUNCTIONS ========================

// Get all classes for a user
export const getUserClasses = async (userId: string): Promise<ClassSchedule[]> => {
  try {
    if (typeof window === 'undefined') return [];
    
    const stored = localStorage.getItem(CLASSES_STORAGE_KEY);
    if (!stored) return [];

    const allClasses = JSON.parse(stored) as ClassSchedule[];
    const userClasses = allClasses.filter(c => c.userId === userId);
    
    return userClasses.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch (error) {
    console.error('Error getting user classes:', error);
    return [];
  }
};

// Get class by ID
export const getClass = async (classId: string): Promise<ClassSchedule | null> => {
  try {
    if (typeof window === 'undefined') return null;
    
    const stored = localStorage.getItem(CLASSES_STORAGE_KEY);
    if (!stored) return null;

    const allClasses = JSON.parse(stored) as ClassSchedule[];
    return allClasses.find(c => c.id === classId) || null;
  } catch (error) {
    console.error('Error getting class:', error);
    return null;
  }
};

// Create a new class schedule
export const createClass = async (classSchedule: ClassSchedule): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    const stored = localStorage.getItem(CLASSES_STORAGE_KEY);
    const allClasses: ClassSchedule[] = stored ? JSON.parse(stored) : [];
    
    const newClass: ClassSchedule = {
      ...classSchedule,
      id: classSchedule.id || `class-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allClasses.push(newClass);
    localStorage.setItem(CLASSES_STORAGE_KEY, JSON.stringify(allClasses));
    
    return newClass.id;
  } catch (error) {
    console.error('Error creating class:', error);
    throw error;
  }
};

// Update a class schedule
export const updateClass = async (classId: string, updates: Partial<ClassSchedule>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    const stored = localStorage.getItem(CLASSES_STORAGE_KEY);
    const allClasses: ClassSchedule[] = stored ? JSON.parse(stored) : [];
    
    const classIndex = allClasses.findIndex(c => c.id === classId);
    if (classIndex === -1) throw new Error('Class not found');
    
    allClasses[classIndex] = {
      ...allClasses[classIndex],
      ...updates,
      updatedAt: new Date(),
    };
    
    localStorage.setItem(CLASSES_STORAGE_KEY, JSON.stringify(allClasses));
  } catch (error) {
    console.error('Error updating class:', error);
    throw error;
  }
};

// Delete a class schedule
export const deleteClass = async (classId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    const stored = localStorage.getItem(CLASSES_STORAGE_KEY);
    const allClasses: ClassSchedule[] = stored ? JSON.parse(stored) : [];
    
    const filtered = allClasses.filter(c => c.id !== classId);
    localStorage.setItem(CLASSES_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting class:', error);
    throw error;
  }
};

// Get classes by day of week
export const getClassesByDay = async (userId: string, day: string): Promise<ClassSchedule[]> => {
  try {
    const classes = await getUserClasses(userId);
    return classes.filter(c => c.daysOfWeek.includes(day as any) && c.isActive);
  } catch (error) {
    console.error('Error getting classes by day:', error);
    return [];
  }
};

// ======================== LEGACY ROUTINE FUNCTIONS ========================

// Get all routines from localStorage
export const getUserRoutines = async (userId: string): Promise<Routine[]> => {
  try {
    // Check if we're in browser
    if (typeof window === 'undefined') return [];
    
    const stored = localStorage.getItem(ROUTINES_STORAGE_KEY);
    if (!stored) return [];

    const allRoutines = JSON.parse(stored) as Routine[];
    const userRoutines = allRoutines.filter(r => r.userId === userId);
    
    // Sort by created date descending
    return userRoutines.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch (error) {
    console.error('Error getting user routines:', error);
    return [];
  }
};

// Get routine by ID
export const getRoutine = async (routineId: string): Promise<Routine | null> => {
  try {
    if (typeof window === 'undefined') return null;
    
    const stored = localStorage.getItem(ROUTINES_STORAGE_KEY);
    if (!stored) return null;

    const allRoutines = JSON.parse(stored) as Routine[];
    return allRoutines.find(r => r.id === routineId) || null;
  } catch (error) {
    console.error('Error getting routine:', error);
    return null;
  }
};

// Create a new routine
export const createRoutine = async (routine: Routine): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    const stored = localStorage.getItem(ROUTINES_STORAGE_KEY);
    const allRoutines: Routine[] = stored ? JSON.parse(stored) : [];

    // Generate ID if not provided
    const id = routine.id || `routine-${Date.now()}-${Math.random()}`;
    
    const newRoutine: Routine = {
      ...routine,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    allRoutines.push(newRoutine);
    localStorage.setItem(ROUTINES_STORAGE_KEY, JSON.stringify(allRoutines));
    
    return id;
  } catch (error) {
    console.error('Error creating routine:', error);
    throw error;
  }
};

// Update routine
export const updateRoutine = async (routineId: string, updates: Partial<Routine>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    const stored = localStorage.getItem(ROUTINES_STORAGE_KEY);
    if (!stored) throw new Error('No routines found');

    const allRoutines: Routine[] = JSON.parse(stored);
    const index = allRoutines.findIndex(r => r.id === routineId);
    
    if (index === -1) throw new Error('Routine not found');

    allRoutines[index] = {
      ...allRoutines[index],
      ...updates,
      id: routineId,
      updatedAt: new Date(),
    };

    localStorage.setItem(ROUTINES_STORAGE_KEY, JSON.stringify(allRoutines));
  } catch (error) {
    console.error('Error updating routine:', error);
    throw error;
  }
};

// Delete routine
export const deleteRoutine = async (routineId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    const stored = localStorage.getItem(ROUTINES_STORAGE_KEY);
    if (!stored) throw new Error('No routines found');

    const allRoutines: Routine[] = JSON.parse(stored);
    const filtered = allRoutines.filter(r => r.id !== routineId);
    
    localStorage.setItem(ROUTINES_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting routine:', error);
    throw error;
  }
};

// Update task in routine
export const updateRoutineTask = async (routineId: string, updatedTasks: Task[]): Promise<void> => {
  try {
    await updateRoutine(routineId, { tasks: updatedTasks });
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
};

// Log routine progress
export const logRoutineProgress = async (progress: RoutineProgress): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    const stored = localStorage.getItem(PROGRESS_STORAGE_KEY);
    const allProgress: RoutineProgress[] = stored ? JSON.parse(stored) : [];

    const id = `progress-${Date.now()}-${Math.random()}`;
    const newProgress: RoutineProgress = {
      ...progress,
      id,
    };

    allProgress.push(newProgress);
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(allProgress));
    
    return id;
  } catch (error) {
    console.error('Error logging progress:', error);
    throw error;
  }
};

// Get routine progress
export const getRoutineProgress = async (routineId: string, userId: string): Promise<RoutineProgress[]> => {
  try {
    if (typeof window === 'undefined') return [];
    
    const stored = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!stored) return [];

    const allProgress: RoutineProgress[] = JSON.parse(stored);
    return allProgress.filter(p => p.routineId === routineId && p.userId === userId);
  } catch (error) {
    console.error('Error getting routine progress:', error);
    return [];
  }
};

// ======================== MASTER DATA CRUD FUNCTIONS ========================

// BATCH FUNCTIONS
export const getBatches = async (userId: string): Promise<Batch[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(BATCHES_STORAGE_KEY);
    if (!stored) return [];
    const allBatches: Batch[] = JSON.parse(stored);
    return allBatches.filter(b => b.userId === userId);
  } catch (error) {
    console.error('Error getting batches:', error);
    return [];
  }
};

export const createBatch = async (batch: Omit<Batch, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(BATCHES_STORAGE_KEY);
    const allBatches: Batch[] = stored ? JSON.parse(stored) : [];
    
    const newBatch: Batch = {
      ...batch,
      id: `batch-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allBatches.push(newBatch);
    localStorage.setItem(BATCHES_STORAGE_KEY, JSON.stringify(allBatches));
    return newBatch.id;
  } catch (error) {
    console.error('Error creating batch:', error);
    throw error;
  }
};

export const updateBatch = async (batchId: string, updates: Partial<Batch>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(BATCHES_STORAGE_KEY);
    const allBatches: Batch[] = stored ? JSON.parse(stored) : [];
    
    const index = allBatches.findIndex(b => b.id === batchId);
    if (index === -1) throw new Error('Batch not found');
    
    allBatches[index] = { ...allBatches[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(BATCHES_STORAGE_KEY, JSON.stringify(allBatches));
  } catch (error) {
    console.error('Error updating batch:', error);
    throw error;
  }
};

export const deleteBatch = async (batchId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(BATCHES_STORAGE_KEY);
    const allBatches: Batch[] = stored ? JSON.parse(stored) : [];
    const filtered = allBatches.filter(b => b.id !== batchId);
    localStorage.setItem(BATCHES_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting batch:', error);
    throw error;
  }
};

// SECTION FUNCTIONS
export const getSections = async (userId: string): Promise<Section[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(SECTIONS_STORAGE_KEY);
    if (!stored) return [];
    const allSections: Section[] = JSON.parse(stored);
    return allSections.filter(s => s.userId === userId);
  } catch (error) {
    console.error('Error getting sections:', error);
    return [];
  }
};

export const createSection = async (section: Omit<Section, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(SECTIONS_STORAGE_KEY);
    const allSections: Section[] = stored ? JSON.parse(stored) : [];
    
    const newSection: Section = {
      ...section,
      id: `section-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allSections.push(newSection);
    localStorage.setItem(SECTIONS_STORAGE_KEY, JSON.stringify(allSections));
    return newSection.id;
  } catch (error) {
    console.error('Error creating section:', error);
    throw error;
  }
};

export const updateSection = async (sectionId: string, updates: Partial<Section>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(SECTIONS_STORAGE_KEY);
    const allSections: Section[] = stored ? JSON.parse(stored) : [];
    
    const index = allSections.findIndex(s => s.id === sectionId);
    if (index === -1) throw new Error('Section not found');
    
    allSections[index] = { ...allSections[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(SECTIONS_STORAGE_KEY, JSON.stringify(allSections));
  } catch (error) {
    console.error('Error updating section:', error);
    throw error;
  }
};

export const deleteSection = async (sectionId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(SECTIONS_STORAGE_KEY);
    const allSections: Section[] = stored ? JSON.parse(stored) : [];
    const filtered = allSections.filter(s => s.id !== sectionId);
    localStorage.setItem(SECTIONS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting section:', error);
    throw error;
  }
};

// TEACHER FUNCTIONS
export const getTeachers = async (userId: string): Promise<Teacher[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(TEACHERS_STORAGE_KEY);
    if (!stored) return [];
    const allTeachers: Teacher[] = JSON.parse(stored);
    return allTeachers.filter(t => t.userId === userId);
  } catch (error) {
    console.error('Error getting teachers:', error);
    return [];
  }
};

export const createTeacher = async (teacher: Omit<Teacher, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(TEACHERS_STORAGE_KEY);
    const allTeachers: Teacher[] = stored ? JSON.parse(stored) : [];
    
    const newTeacher: Teacher = {
      ...teacher,
      id: `teacher-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allTeachers.push(newTeacher);
    localStorage.setItem(TEACHERS_STORAGE_KEY, JSON.stringify(allTeachers));
    return newTeacher.id;
  } catch (error) {
    console.error('Error creating teacher:', error);
    throw error;
  }
};

export const updateTeacher = async (teacherId: string, updates: Partial<Teacher>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(TEACHERS_STORAGE_KEY);
    const allTeachers: Teacher[] = stored ? JSON.parse(stored) : [];
    
    const index = allTeachers.findIndex(t => t.id === teacherId);
    if (index === -1) throw new Error('Teacher not found');
    
    allTeachers[index] = { ...allTeachers[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(TEACHERS_STORAGE_KEY, JSON.stringify(allTeachers));
  } catch (error) {
    console.error('Error updating teacher:', error);
    throw error;
  }
};

export const deleteTeacher = async (teacherId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(TEACHERS_STORAGE_KEY);
    const allTeachers: Teacher[] = stored ? JSON.parse(stored) : [];
    const filtered = allTeachers.filter(t => t.id !== teacherId);
    localStorage.setItem(TEACHERS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting teacher:', error);
    throw error;
  }
};

// COURSE FUNCTIONS
export const getCourses = async (userId: string): Promise<Course[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(COURSES_STORAGE_KEY);
    if (!stored) return [];
    const allCourses: Course[] = JSON.parse(stored);
    return allCourses.filter(c => c.userId === userId);
  } catch (error) {
    console.error('Error getting courses:', error);
    return [];
  }
};

export const createCourse = async (course: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(COURSES_STORAGE_KEY);
    const allCourses: Course[] = stored ? JSON.parse(stored) : [];
    
    const newCourse: Course = {
      ...course,
      id: `course-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allCourses.push(newCourse);
    localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(allCourses));
    return newCourse.id;
  } catch (error) {
    console.error('Error creating course:', error);
    throw error;
  }
};

export const updateCourse = async (courseId: string, updates: Partial<Course>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(COURSES_STORAGE_KEY);
    const allCourses: Course[] = stored ? JSON.parse(stored) : [];
    
    const index = allCourses.findIndex(c => c.id === courseId);
    if (index === -1) throw new Error('Course not found');
    
    allCourses[index] = { ...allCourses[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(allCourses));
  } catch (error) {
    console.error('Error updating course:', error);
    throw error;
  }
};

export const deleteCourse = async (courseId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(COURSES_STORAGE_KEY);
    const allCourses: Course[] = stored ? JSON.parse(stored) : [];
    const filtered = allCourses.filter(c => c.id !== courseId);
    localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting course:', error);
    throw error;
  }
};

// CLASSROOM FUNCTIONS
export const getClassrooms = async (userId: string): Promise<Classroom[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(CLASSROOMS_STORAGE_KEY);
    if (!stored) return [];
    const allClassrooms: Classroom[] = JSON.parse(stored);
    return allClassrooms.filter(c => c.userId === userId);
  } catch (error) {
    console.error('Error getting classrooms:', error);
    return [];
  }
};

export const createClassroom = async (classroom: Omit<Classroom, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(CLASSROOMS_STORAGE_KEY);
    const allClassrooms: Classroom[] = stored ? JSON.parse(stored) : [];
    
    const newClassroom: Classroom = {
      ...classroom,
      id: `classroom-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allClassrooms.push(newClassroom);
    localStorage.setItem(CLASSROOMS_STORAGE_KEY, JSON.stringify(allClassrooms));
    return newClassroom.id;
  } catch (error) {
    console.error('Error creating classroom:', error);
    throw error;
  }
};

export const updateClassroom = async (classroomId: string, updates: Partial<Classroom>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(CLASSROOMS_STORAGE_KEY);
    const allClassrooms: Classroom[] = stored ? JSON.parse(stored) : [];
    
    const index = allClassrooms.findIndex(c => c.id === classroomId);
    if (index === -1) throw new Error('Classroom not found');
    
    allClassrooms[index] = { ...allClassrooms[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(CLASSROOMS_STORAGE_KEY, JSON.stringify(allClassrooms));
  } catch (error) {
    console.error('Error updating classroom:', error);
    throw error;
  }
};

export const deleteClassroom = async (classroomId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(CLASSROOMS_STORAGE_KEY);
    const allClassrooms: Classroom[] = stored ? JSON.parse(stored) : [];
    const filtered = allClassrooms.filter(c => c.id !== classroomId);
    localStorage.setItem(CLASSROOMS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting classroom:', error);
    throw error;
  }
};

// TIME SLOT FUNCTIONS
export const getTimeSlots = async (userId: string): Promise<TimeSlot[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(TIMESLOTS_STORAGE_KEY);
    if (!stored) return [];
    const allTimeSlots: TimeSlot[] = JSON.parse(stored);
    return allTimeSlots.filter(t => t.userId === userId);
  } catch (error) {
    console.error('Error getting time slots:', error);
    return [];
  }
};

export const createTimeSlot = async (timeSlot: Omit<TimeSlot, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(TIMESLOTS_STORAGE_KEY);
    const allTimeSlots: TimeSlot[] = stored ? JSON.parse(stored) : [];
    
    const newTimeSlot: TimeSlot = {
      ...timeSlot,
      id: `timeslot-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allTimeSlots.push(newTimeSlot);
    localStorage.setItem(TIMESLOTS_STORAGE_KEY, JSON.stringify(allTimeSlots));
    return newTimeSlot.id;
  } catch (error) {
    console.error('Error creating time slot:', error);
    throw error;
  }
};

export const updateTimeSlot = async (timeSlotId: string, updates: Partial<TimeSlot>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(TIMESLOTS_STORAGE_KEY);
    const allTimeSlots: TimeSlot[] = stored ? JSON.parse(stored) : [];
    
    const index = allTimeSlots.findIndex(t => t.id === timeSlotId);
    if (index === -1) throw new Error('TimeSlot not found');
    
    allTimeSlots[index] = { ...allTimeSlots[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(TIMESLOTS_STORAGE_KEY, JSON.stringify(allTimeSlots));
  } catch (error) {
    console.error('Error updating time slot:', error);
    throw error;
  }
};

export const deleteTimeSlot = async (timeSlotId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(TIMESLOTS_STORAGE_KEY);
    const allTimeSlots: TimeSlot[] = stored ? JSON.parse(stored) : [];
    const filtered = allTimeSlots.filter(t => t.id !== timeSlotId);
    localStorage.setItem(TIMESLOTS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting time slot:', error);
    throw error;
  }
};

// COURSE REQUIREMENT FUNCTIONS
export const getCourseRequirements = async (userId: string): Promise<CourseRequirement[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(COURSE_REQUIREMENTS_STORAGE_KEY);
    if (!stored) return [];
    const allRequirements: CourseRequirement[] = JSON.parse(stored);
    return allRequirements.filter(r => r.userId === userId);
  } catch (error) {
    console.error('Error getting course requirements:', error);
    return [];
  }
};

export const createCourseRequirement = async (requirement: Omit<CourseRequirement, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(COURSE_REQUIREMENTS_STORAGE_KEY);
    const allRequirements: CourseRequirement[] = stored ? JSON.parse(stored) : [];
    
    const newRequirement: CourseRequirement = {
      ...requirement,
      id: `requirement-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allRequirements.push(newRequirement);
    localStorage.setItem(COURSE_REQUIREMENTS_STORAGE_KEY, JSON.stringify(allRequirements));
    return newRequirement.id;
  } catch (error) {
    console.error('Error creating course requirement:', error);
    throw error;
  }
};

export const deleteCourseRequirement = async (requirementId: string): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(COURSE_REQUIREMENTS_STORAGE_KEY);
    const allRequirements: CourseRequirement[] = stored ? JSON.parse(stored) : [];
    const filtered = allRequirements.filter(r => r.id !== requirementId);
    localStorage.setItem(COURSE_REQUIREMENTS_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting course requirement:', error);
    throw error;
  }
};

// ROUTINE TEMPLATE FUNCTIONS
export const getRoutineTemplates = async (userId: string): Promise<RoutineTemplate[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(ROUTINE_TEMPLATES_STORAGE_KEY);
    if (!stored) return [];
    const allTemplates: RoutineTemplate[] = JSON.parse(stored);
    return allTemplates.filter(t => t.userId === userId);
  } catch (error) {
    console.error('Error getting routine templates:', error);
    return [];
  }
};

export const createRoutineTemplate = async (template: Omit<RoutineTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(ROUTINE_TEMPLATES_STORAGE_KEY);
    const allTemplates: RoutineTemplate[] = stored ? JSON.parse(stored) : [];
    
    const newTemplate: RoutineTemplate = {
      ...template,
      id: `template-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    allTemplates.push(newTemplate);
    localStorage.setItem(ROUTINE_TEMPLATES_STORAGE_KEY, JSON.stringify(allTemplates));
    return newTemplate.id;
  } catch (error) {
    console.error('Error creating routine template:', error);
    throw error;
  }
};

// ======================== ROUTINE GENERATION LOGIC ========================

export const generateRoutineVersions = async (templateId: string, userId: string): Promise<GeneratedRoutine[]> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    
    // Get template
    const templates = await getRoutineTemplates(userId);
    const template = templates.find(t => t.id === templateId);
    if (!template) throw new Error('Template not found');
    
    // Get all master data
    const [teachers, courses, classrooms, timeSlots, requirements] = await Promise.all([
      getTeachers(userId),
      getCourses(userId),
      getClassrooms(userId),
      getTimeSlots(userId),
      getCourseRequirements(userId)
    ]);
    
    // Filter requirements for this template
    const templateRequirements = requirements.filter(r =>
      template.batchIds.includes(r.batchId) &&
      template.sectionIds.includes(r.sectionId)
    );
    
    const generatedRoutines: GeneratedRoutine[] = [];
    const days: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    
    // Generate multiple versions
    for (let version = 1; version <= template.numberOfVersions; version++) {
      const classes: ClassSchedule[] = [];
      let teacherIndex = 0;
      let classroomIndex = 0;
      
      // For each course requirement, create a class
      for (const req of templateRequirements) {
        const course = courses.find(c => c.id === req.courseId);
        if (!course) continue;
        
        // Assign teachers and classrooms (rotate through them)
        const assignedTeachers = [teachers[teacherIndex % teachers.length]?.name || 'Unassigned'];
        const assignedClassrooms = [classrooms[classroomIndex % classrooms.length]?.name || 'Unassigned'];
        
        // Assign time slots based on frequency
        const classTimeSlots = template.preferredTimeSlots.slice(0, req.frequency);
        
        if (classTimeSlots.length > 0) {
          const slot = classTimeSlots[0];
          const newClass: ClassSchedule = {
            id: `generated-class-${Date.now()}-${Math.random()}`,
            userId,
            courseCode: course.code,
            courseTitle: course.title,
            teachers: assignedTeachers,
            classrooms: assignedClassrooms,
            section: template.sectionIds.join(', '),
            batch: template.batchIds.join(', '),
            daysOfWeek: [slot.day],
            startTime: slot.startTime,
            endTime: slot.endTime,
            breaks: [],
            capacity: classrooms[classroomIndex % classrooms.length]?.capacity || 50,
            numberOfStudents: Math.floor(Math.random() * 40) + 10,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
            notes: `Auto-generated for version ${version}`,
          };
          
          classes.push(newClass);
        }
        
        teacherIndex++;
        classroomIndex++;
      }
      
      const routine: GeneratedRoutine = {
        id: `routine-${Date.now()}-v${version}`,
        userId,
        templateId,
        versionNumber: version,
        name: `Version ${version} - ${version === 1 ? 'Morning Focus' : version === 2 ? 'Balanced' : 'Afternoon Focus'}`,
        classes,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      generatedRoutines.push(routine);
    }
    
    // Save generated routines
    const stored = localStorage.getItem(GENERATED_ROUTINES_STORAGE_KEY);
    const allGenerated: GeneratedRoutine[] = stored ? JSON.parse(stored) : [];
    allGenerated.push(...generatedRoutines);
    localStorage.setItem(GENERATED_ROUTINES_STORAGE_KEY, JSON.stringify(allGenerated));
    
    return generatedRoutines;
  } catch (error) {
    console.error('Error generating routine versions:', error);
    throw error;
  }
};

export const getGeneratedRoutines = async (userId: string): Promise<GeneratedRoutine[]> => {
  try {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(GENERATED_ROUTINES_STORAGE_KEY);
    if (!stored) return [];
    const allGenerated: GeneratedRoutine[] = JSON.parse(stored);
    return allGenerated.filter(r => r.userId === userId);
  } catch (error) {
    console.error('Error getting generated routines:', error);
    return [];
  }
};

export const getGeneratedRoutine = async (routineId: string): Promise<GeneratedRoutine | null> => {
  try {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem(GENERATED_ROUTINES_STORAGE_KEY);
    if (!stored) return null;
    const allGenerated: GeneratedRoutine[] = JSON.parse(stored);
    return allGenerated.find(r => r.id === routineId) || null;
  } catch (error) {
    console.error('Error getting generated routine:', error);
    return null;
  }
};

export const updateGeneratedRoutine = async (routineId: string, updates: Partial<GeneratedRoutine>): Promise<void> => {
  try {
    if (typeof window === 'undefined') throw new Error('Not in browser');
    const stored = localStorage.getItem(GENERATED_ROUTINES_STORAGE_KEY);
    const allGenerated: GeneratedRoutine[] = stored ? JSON.parse(stored) : [];
    
    const index = allGenerated.findIndex(r => r.id === routineId);
    if (index === -1) throw new Error('Generated routine not found');
    
    allGenerated[index] = { ...allGenerated[index], ...updates, updatedAt: new Date() };
    localStorage.setItem(GENERATED_ROUTINES_STORAGE_KEY, JSON.stringify(allGenerated));
  } catch (error) {
    console.error('Error updating generated routine:', error);
    throw error;
  }
};
