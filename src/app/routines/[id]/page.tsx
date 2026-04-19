'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getRoutine, updateRoutineTask, logRoutineProgress } from '@/services/routineService';
import { Routine, Task, RoutineProgress } from '@/types/routine';
import TaskList from '@/components/TaskList';
import { calculateCompletionPercentage, getTotalDuration } from '@/utils/routineHelpers';
import { format, addDays } from 'date-fns';
import { Calendar, Clock, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function RoutineDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const routineId = params.id as string;

  const [routine, setRoutine] = useState<Routine | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadRoutine();
  }, [routineId]);

  const loadRoutine = async () => {
    try {
      setLoading(true);
      const data = await getRoutine(routineId);
      setRoutine(data);
      setError(null);
    } catch (err) {
      console.error('Error loading routine:', err);
      setError('Failed to load routine');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTask = async (taskId: string, completed: boolean) => {
    if (!routine) return;

    try {
      setIsSaving(true);
      const updatedTasks = routine.tasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              completed,
              completedAt: completed ? new Date() : undefined,
            }
          : task
      );

      await updateRoutineTask(routine.id, updatedTasks);
      setRoutine({ ...routine, tasks: updatedTasks });

      const completedTasks = updatedTasks.filter(t => t.completed).length;
      const progress: RoutineProgress = {
        id: '',
        userId: routine.userId,
        routineId: routine.id,
        date: new Date(),
        completedTasks,
        totalTasks: updatedTasks.length,
        completionPercentage: calculateCompletionPercentage(updatedTasks),
      };

      await logRoutineProgress(progress);
    } catch (err) {
      console.error('Error updating task:', err);
      alert('Failed to update task');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading routine...</p>
        </div>
      </div>
    );
  }

  if (error || !routine) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">⚠️ {error || 'Routine not found'}</div>
          <Link href="/" className="text-blue-600 hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const completionPercent = calculateCompletionPercentage(routine.tasks);
  const totalDuration = getTotalDuration(routine.tasks);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft size={24} />
            </Link>
            <div className="flex-1 text-center">
              <h1 className="text-2xl font-bold text-gray-900">{routine.title}</h1>
            </div>
            <Link
              href={`/routines/${routine.id}/edit`}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition"
            >
              Edit
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Routine Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          {routine.description && (
            <p className="text-gray-600 mb-4">{routine.description}</p>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {routine.category && (
              <div>
                <span className="text-xs text-gray-600 uppercase">Category</span>
                <div className="text-sm font-medium text-gray-900">{routine.category}</div>
              </div>
            )}
            <div>
              <span className="text-xs text-gray-600 uppercase">Total Duration</span>
              <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
                <Clock size={16} />
                {totalDuration} min
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-600 uppercase">Completion</span>
              <div className="text-sm font-medium text-gray-900">{completionPercent}%</div>
            </div>
            <div>
              <span className="text-xs text-gray-600 uppercase">Status</span>
              <div className={`text-sm font-medium ${routine.isActive ? 'text-green-600' : 'text-gray-600'}`}>
                {routine.isActive ? 'Active' : 'Inactive'}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progress Today</span>
              <span className="text-sm text-gray-600">
                {routine.tasks.filter(t => t.completed).length}/{routine.tasks.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Tasks</h2>
          <TaskList
            tasks={routine.tasks}
            onToggleTask={handleToggleTask}
          />
        </div>
      </main>
    </div>
  );
}
