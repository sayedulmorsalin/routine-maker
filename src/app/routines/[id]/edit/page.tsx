'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import RoutineForm from '@/components/RoutineForm';
import { Routine } from '@/types/routine';
import { getRoutine, updateRoutine } from '@/services/routineService';

export default function EditRoutinePage() {
  const params = useParams();
  const router = useRouter();
  const routineId = params.id as string;

  const [routine, setRoutine] = useState<Routine | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const handleSubmit = async (updatedRoutine: Routine) => {
    try {
      setError(null);
      await updateRoutine(routine!.id, updatedRoutine);
      router.push(`/routines/${routine!.id}`);
    } catch (err) {
      console.error('Error updating routine:', err);
      setError('Failed to update routine. Please try again.');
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

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Edit Routine</h1>
              <p className="text-gray-600 text-sm mt-1">Update your routine details</p>
            </div>
            <Link
              href={`/routines/${routine.id}`}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              ← Back
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            <p className="font-medium">Error: {error}</p>
          </div>
        )}

        <RoutineForm initialRoutine={routine} onSubmit={handleSubmit} />
      </main>
    </div>
  );
}
