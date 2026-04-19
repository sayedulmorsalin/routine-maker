'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import RoutineCard from '@/components/RoutineCard';
import { Routine } from '@/types/routine';

export default function Home() {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Dynamic import to avoid Firebase initialization on server
    import('@/services/routineService').then(async (module) => {
      try {
        const demoUserId = localStorage.getItem('userId') || 'demo-user-' + Date.now();
        localStorage.setItem('userId', demoUserId);
        const data = await module.getUserRoutines(demoUserId);
        setRoutines(data);
        setError(null);
      } catch (err) {
        console.error('Error loading routines:', err);
        setError('Failed to load routines. Please check your Firebase configuration in .env.local');
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const handleDelete = async (routineId: string) => {
    if (!confirm('Are you sure you want to delete this routine?')) return;
    try {
      const { deleteRoutine } = await import('@/services/routineService');
      await deleteRoutine(routineId);
      setRoutines(routines.filter(r => r.id !== routineId));
    } catch (err) {
      console.error('Error deleting routine:', err);
      alert('Failed to delete routine');
    }
  };

  const handleToggle = async (routineId: string, active: boolean) => {
    try {
      const { updateRoutine } = await import('@/services/routineService');
      await updateRoutine(routineId, { isActive: active });
      setRoutines(routines.map(r => (r.id === routineId ? { ...r, isActive: active } : r)));
    } catch (err) {
      console.error('Error updating routine:', err);
      alert('Failed to update routine');
    }
  };

  const categorizedRoutines = routines.reduce((acc, routine) => {
    const cat = routine.category || 'Uncategorized';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(routine);
    return acc;
  }, {} as Record<string, Routine[]>);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Routine Maker</h1>
              <p className="text-gray-600 text-sm mt-1">Build and track your daily, weekly, and monthly routines</p>
            </div>
            <Link
              href="/routines/new"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">New Routine</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            <p className="font-medium">⚠️ {error}</p>
            <p className="text-sm mt-2">
              Please add your Firebase configuration in <code className="bg-red-100 px-2 py-1 rounded">src/config/firebase.ts</code>
            </p>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
            <p className="mt-4 text-gray-600">Loading your routines...</p>
          </div>
        ) : routines.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No routines yet</h2>
            <p className="text-gray-600 mb-6">Create your first routine to get started</p>
            <Link
              href="/routines/new"
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              Create First Routine
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(categorizedRoutines).map(([category, catRoutines]) => {
              const activeRoutines = catRoutines.filter(r => r.isActive);
              const inactiveRoutines = catRoutines.filter(r => !r.isActive);

              return (
                <div key={category}>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">{category}</h2>

                  {activeRoutines.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                      {activeRoutines.map(routine => (
                        <RoutineCard
                          key={routine.id}
                          routine={routine}
                          onDelete={handleDelete}
                          onToggle={handleToggle}
                        />
                      ))}
                    </div>
                  )}

                  {inactiveRoutines.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-600 mb-2">Inactive</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {inactiveRoutines.map(routine => (
                          <RoutineCard
                            key={routine.id}
                            routine={routine}
                            onDelete={handleDelete}
                            onToggle={handleToggle}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
