'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import RoutineForm from '@/components/RoutineForm';
import { Routine } from '@/types/routine';
import { createRoutine } from '@/services/routineService';

export default function NewRoutinePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (routine: Routine) => {
    try {
      setIsLoading(true);
      setError(null);

      const userId = localStorage.getItem('userId') || 'demo-user-' + Date.now();
      routine.userId = userId;

      await createRoutine(routine);
      router.push('/');
    } catch (err) {
      console.error('Error creating routine:', err);
      setError('Failed to create routine. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Create New Routine</h1>
              <p className="text-gray-600 text-sm mt-1">Build a flexible routine that works for you</p>
            </div>
            <Link
              href="/"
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

        <RoutineForm onSubmit={handleSubmit} isLoading={isLoading} />
      </main>
    </div>
  );
}
