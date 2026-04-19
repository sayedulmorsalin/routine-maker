'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ClassForm from '@/components/ClassForm';
import { ClassSchedule } from '@/types/routine';
import { createClass } from '@/services/routineService';
import { ChevronLeft } from 'lucide-react';

export default function NewClassPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (classSchedule: ClassSchedule) => {
    try {
      setIsLoading(true);
      // Use a dummy userId - in a real app, this would come from auth
      const classWithUser = {
        ...classSchedule,
        userId: 'default-user',
      };
      await createClass(classWithUser);
      router.push('/');
    } catch (error) {
      console.error('Error creating class:', error);
      alert('Failed to create class');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 w-fit mb-4">
            <ChevronLeft size={20} />
            Back to Schedule
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Add New Class</h1>
          <p className="text-gray-600 text-sm mt-1">Create a new class schedule</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ClassForm onSubmit={handleSubmit} isLoading={isLoading} />
      </main>
    </div>
  );
}
