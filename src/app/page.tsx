'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Plus, Settings } from 'lucide-react';
import ClassTimetable from '@/components/ClassTimetable';
import { ClassSchedule } from '@/types/routine';
import { getUserClasses, deleteClass, updateClass } from '@/services/routineService';

export default function Home() {
  const [classes, setClasses] = useState<ClassSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load classes on mount
  useEffect(() => {
    const loadClasses = async () => {
      try {
        setLoading(true);
        // Use a dummy userId for now - in a real app, this would come from auth
        const userId = 'default-user';
        const userClasses = await getUserClasses(userId);
        setClasses(userClasses);
        setError(null);
      } catch (err) {
        console.error('Error loading classes:', err);
        setError('Failed to load class schedule');
      } finally {
        setLoading(false);
      }
    };

    loadClasses();
  }, []);

  const handleDelete = useCallback(async (classId: string) => {
    if (!confirm('Are you sure you want to delete this class?')) return;
    try {
      await deleteClass(classId);
      setClasses(classes.filter(c => c.id !== classId));
    } catch (err) {
      console.error('Error deleting class:', err);
      alert('Failed to delete class');
    }
  }, [classes]);

  const handleEdit = useCallback(async (classSchedule: ClassSchedule) => {
    // Navigate to edit page
    window.location.href = `/classes/${classSchedule.id}/edit`;
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Class Schedule</h1>
              <p className="text-gray-600 text-sm mt-1">Manage classes across all classrooms, teachers, and sections</p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/setup"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition"
              >
                <Settings size={20} />
                <span className="hidden sm:inline">Setup & Generate</span>
              </Link>
              <Link
                href="/classes/new"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">Add Class</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="font-medium text-yellow-800">⚠️ {error}</p>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-10 bg-gray-200 rounded w-3/4 mx-auto"></div>
              <div className="h-48 bg-gray-200 rounded"></div>
            </div>
          </div>
        ) : classes.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No classes yet</h3>
            <p className="text-gray-600 mb-6">Create classes manually or use our Setup & Generate system to auto-create multiple routine versions</p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/setup"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                <Settings size={20} />
                Setup & Generate Routines
              </Link>
              <Link
                href="/classes/new"
                className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                <Plus size={20} />
                Create Class Manually
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">
                Weekly Schedule ({classes.length} classes)
              </h2>
            </div>
            <ClassTimetable
              classes={classes}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        )}
      </main>
    </div>
  );
}
