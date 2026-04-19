import { db } from '@/config/firebase';
import { Routine, RoutineProgress, Task } from '@/types/routine';
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
  writeBatch,
} from 'firebase/firestore';

const ROUTINES_COLLECTION = 'routines';
const PROGRESS_COLLECTION = 'progress';

// Convert Firestore timestamp to Date
const convertTimestamp = (timestamp: any): Date => {
  return timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);
};

// Create a new routine
export const createRoutine = async (routine: Routine): Promise<string> => {
  try {
    const routineRef = doc(collection(db!, ROUTINES_COLLECTION));
    const routineData = {
      ...routine,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      schedule: {
        ...routine.schedule,
        startDate: Timestamp.fromDate(new Date(routine.schedule.startDate)),
        endDate: routine.schedule.endDate ? Timestamp.fromDate(new Date(routine.schedule.endDate)) : null,
      },
    };

    await setDoc(routineRef, routineData);
    return routineRef.id;
  } catch (error) {
    console.error('Error creating routine:', error);
    throw error;
  }
};

// Get routine by ID
export const getRoutine = async (routineId: string): Promise<Routine | null> => {
  try {
    const routineDoc = await getDoc(doc(db!, ROUTINES_COLLECTION, routineId));
    if (!routineDoc.exists()) return null;

    const data = routineDoc.data();
    return {
      ...data,
      id: routineDoc.id,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
      schedule: {
        ...data.schedule,
        startDate: convertTimestamp(data.schedule.startDate),
        endDate: data.schedule.endDate ? convertTimestamp(data.schedule.endDate) : undefined,
      },
    } as Routine;
  } catch (error) {
    console.error('Error getting routine:', error);
    throw error;
  }
};

// Get all routines for a user
export const getUserRoutines = async (userId: string): Promise<Routine[]> => {
  try {
    const q = query(
      collection(db!, ROUTINES_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: convertTimestamp(data.createdAt),
        updatedAt: convertTimestamp(data.updatedAt),
        schedule: {
          ...data.schedule,
          startDate: convertTimestamp(data.schedule.startDate),
          endDate: data.schedule.endDate ? convertTimestamp(data.schedule.endDate) : undefined,
        },
      } as Routine;
    });
  } catch (error) {
    console.error('Error getting user routines:', error);
    throw error;
  }
};

// Update routine
export const updateRoutine = async (routineId: string, updates: Partial<Routine>): Promise<void> => {
  try {
    const routineRef = doc(db!, ROUTINES_COLLECTION, routineId);
    const updateData: any = {
      ...updates,
      updatedAt: Timestamp.now(),
    };

    if (updates.schedule) {
      updateData.schedule = {
        ...updates.schedule,
        startDate: Timestamp.fromDate(new Date(updates.schedule.startDate)),
        endDate: updates.schedule.endDate ? Timestamp.fromDate(new Date(updates.schedule.endDate)) : null,
      };
    }

    await updateDoc(routineRef, updateData);
  } catch (error) {
    console.error('Error updating routine:', error);
    throw error;
  }
};

// Delete routine
export const deleteRoutine = async (routineId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db!, ROUTINES_COLLECTION, routineId));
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
    const progressRef = doc(collection(db!, PROGRESS_COLLECTION));
    const progressData = {
      ...progress,
      date: Timestamp.fromDate(new Date(progress.date)),
    };

    await setDoc(progressRef, progressData);
    return progressRef.id;
  } catch (error) {
    console.error('Error logging progress:', error);
    throw error;
  }
};

// Get routine progress for a date range
export const getRoutineProgress = async (
  userId: string,
  routineId: string,
  startDate: Date,
  endDate: Date
): Promise<RoutineProgress[]> => {
  try {
    const q = query(
      collection(db!, PROGRESS_COLLECTION),
      where('userId', '==', userId),
      where('routineId', '==', routineId),
      where('date', '>=', Timestamp.fromDate(startDate)),
      where('date', '<=', Timestamp.fromDate(endDate)),
      orderBy('date', 'desc')
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        date: convertTimestamp(data.date),
      } as RoutineProgress;
    });
  } catch (error) {
    console.error('Error getting progress:', error);
    throw error;
  }
};
